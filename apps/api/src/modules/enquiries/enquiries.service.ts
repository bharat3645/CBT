import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { desc, eq } from "drizzle-orm";
import { enquiries, notifications, users, type Db } from "@cbt/db";
import {
  ENQUIRY_NOTIFICATION_TYPE,
  PLATFORM_SCOPE,
  type EnquiryStatus,
  type EnquiryView,
  type enquiryInput,
} from "@cbt/contracts/enquiries";
import type { z } from "zod";
import { DB, DB_SYSTEM } from "../../common/db/db.module";

type Row = typeof enquiries.$inferSelect;
const view = (r: Row): EnquiryView => ({
  id: r.id,
  firstName: r.firstName,
  lastName: r.lastName,
  email: r.email,
  phone: r.phone,
  instituteName: r.instituteName,
  subject: r.subject,
  message: r.message,
  status: r.status,
  createdAt: new Date(r.createdAt).toISOString(),
});

/**
 * Landing-page contact form. Submissions are public (written with the system connection, since a visitor has no
 * tenant context); reading and triaging them is platform-owner only, enforced by @Can and by the table's RLS policy.
 * The alert email is not sent inline: one pending outbox row per platform owner, which the notify worker drains.
 */
@Injectable()
export class EnquiriesService {
  constructor(
    @Inject(DB) private readonly db: Db,
    @Inject(DB_SYSTEM) private readonly system: Db,
  ) {}

  async submit(input: z.output<typeof enquiryInput>): Promise<{ ok: true }> {
    // Honeypot filled: answer exactly like a real submission so bots learn nothing, but store nothing.
    if (input.website) return { ok: true };

    await this.system.transaction(async (tx) => {
      const [row] = await tx
        .insert(enquiries)
        .values({
          firstName: input.firstName,
          lastName: input.lastName,
          email: input.email,
          phone: input.phone,
          instituteName: input.instituteName,
          subject: input.subject,
          message: input.message,
        })
        .returning();
      const owners = await tx.select({ id: users.id }).from(users).where(eq(users.role, "super_admin"));
      const who = [input.firstName, input.lastName].filter(Boolean).join(" ");
      const from = input.instituteName ? `${who} (${input.instituteName})` : who;
      for (const owner of owners) {
        await tx
          .insert(notifications)
          .values({
            instituteId: PLATFORM_SCOPE,
            userId: owner.id,
            type: ENQUIRY_NOTIFICATION_TYPE,
            channel: "email",
            dedupeKey: `enquiry:${row!.id}:${owner.id}:email`,
            title: `New enquiry from ${from}`,
            body: `${input.subject ? `${input.subject}\n\n` : ""}${input.message}\n\nReply to ${input.email}${input.phone ? ` or call ${input.phone}` : ""}.`,
            data: { enquiryId: row!.id },
            status: "pending",
          })
          .onConflictDoNothing();
      }
    });
    return { ok: true };
  }

  async list(status?: EnquiryStatus): Promise<EnquiryView[]> {
    const rows = await this.db
      .select()
      .from(enquiries)
      .where(status ? eq(enquiries.status, status) : undefined)
      .orderBy(desc(enquiries.createdAt))
      .limit(500);
    return rows.map(view);
  }

  async setStatus(id: string, status: EnquiryStatus): Promise<EnquiryView> {
    const [row] = await this.db.update(enquiries).set({ status, updatedAt: new Date() }).where(eq(enquiries.id, id)).returning();
    if (!row) throw new NotFoundException("Enquiry not found");
    return view(row);
  }
}
