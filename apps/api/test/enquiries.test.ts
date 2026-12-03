import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import { enquiries, notifications, withTenant } from "@cbt/db";
import { ENQUIRY_NOTIFICATION_TYPE, PLATFORM_SCOPE } from "@cbt/contracts/enquiries";
import { bootHarness, type Fixture, type Harness } from "./harness";

let h: Harness;
let A: Fixture;
let ownerCookie: string;
let ownerId: string;

beforeAll(async () => {
  h = await bootHarness();
  A = await h.createInstitute("enq-a");
  ownerId = (await h.createSuperAdmin("owner@enquiries.test")).userId;
  ownerCookie = await h.login("owner@enquiries.test");
});
afterAll(async () => h?.close());

const valid = {
  firstName: "Meera",
  lastName: "Joshi",
  email: "Meera@Example.test",
  phone: "+91 98765 43210",
  instituteName: "Joshi Classes",
  subject: "Pilot for JEE batches",
  message: "We have 120 students across 3 JEE batches and would like a pilot.",
};

describe("landing-page enquiries", () => {
  it("accepts a public submission, stores it and queues an email for the platform owner", async () => {
    const res = await h.http().post("/api/v1/enquiries").send(valid);
    expect(res.status).toBe(202);
    expect(res.body).toEqual({ ok: true });

    const [row] = await h.db.select().from(enquiries).where(eq(enquiries.email, "meera@example.test"));
    expect(row).toMatchObject({ firstName: "Meera", instituteName: "Joshi Classes", status: "new" });

    const mail = await h.db.select().from(notifications).where(eq(notifications.type, ENQUIRY_NOTIFICATION_TYPE));
    expect(mail).toHaveLength(1);
    expect(mail[0]).toMatchObject({ userId: ownerId, channel: "email", status: "pending", instituteId: PLATFORM_SCOPE });
    expect(mail[0]!.title).toBe("New enquiry from Meera Joshi (Joshi Classes)");
  });

  it("rejects invalid input with 400 and stores nothing", async () => {
    const before = (await h.db.select().from(enquiries)).length;
    expect((await h.http().post("/api/v1/enquiries").send({ ...valid, email: "not-an-email" })).status).toBe(400);
    expect((await h.http().post("/api/v1/enquiries").send({ ...valid, message: "short" })).status).toBe(400);
    expect((await h.db.select().from(enquiries)).length).toBe(before);
  });

  it("silently drops a bot that fills the honeypot", async () => {
    const before = (await h.db.select().from(enquiries)).length;
    const res = await h.http().post("/api/v1/enquiries").send({ ...valid, email: "bot@spam.test", website: "http://spam.test" });
    expect(res.status).toBe(202);
    expect((await h.db.select().from(enquiries)).length).toBe(before);
  });

  it("lets the platform owner list enquiries and change their status", async () => {
    const owner = h.as(ownerCookie);
    const list = await owner.get("/api/v1/enquiries?status=new");
    expect(list.status).toBe(200);
    expect(list.body.map((e: any) => e.email)).toEqual(["meera@example.test"]);

    const id = list.body[0].id;
    const upd = await owner.patch(`/api/v1/enquiries/${id}`, { status: "replied" });
    expect(upd.status).toBe(200);
    expect(upd.body.status).toBe("replied");
    expect((await owner.get("/api/v1/enquiries?status=new")).body).toEqual([]);
    expect((await owner.patch(`/api/v1/enquiries/${id}`, { status: "deleted" })).status).toBe(400);
  });

  it("refuses every institute role, and RLS hides the table from tenant connections", async () => {
    for (const p of [A.admin, A.teacher, A.student, A.parent]) {
      const api = h.as(await h.login(p.email), A.institute.id);
      expect((await api.get("/api/v1/enquiries")).status).toBe(403);
    }
    expect((await h.http().get("/api/v1/enquiries")).status).toBe(401);

    const seen = await withTenant(h.db, { instituteId: A.institute.id, userId: A.admin.userId, role: "institute_admin", isSuperAdmin: false }, (tx) =>
      tx.select().from(enquiries),
    );
    expect(seen).toEqual([]);
  });
});
