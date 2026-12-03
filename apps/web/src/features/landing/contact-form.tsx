"use client";

import * as React from "react";
import { useMutation } from "@tanstack/react-query";
import { BookOpenText, Building2, CheckCircle2, Mail, Phone, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@cbt/ui";
import { enquiryInput, type EnquiryInput } from "@cbt/contracts/enquiries";
import { ErrorNote } from "@/components/ui-kit";
import { api } from "@/lib/api-client";
import { IS_DEMO } from "@/lib/demo/flag";

type Values = Required<Omit<EnquiryInput, "website">> & { website: string };
type Key = keyof Values;

const EMPTY: Values = { firstName: "", lastName: "", email: "", phone: "", instituteName: "", subject: "", message: "", website: "" };

const base =
  "w-full rounded-lg border border-input bg-card pr-3 text-[0.95rem] placeholder:text-muted-foreground/80 shadow-[inset_1px_1px_2px_oklch(var(--shade)/0.06)] focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 aria-[invalid=true]:border-destructive";
const field = `${base} h-12 pl-11`;

function Input({ id, label, icon: Icon, value, error, onChange, ...rest }: {
  id: Key; label: string; icon: LucideIcon; value: string; error?: string; onChange: (v: string) => void;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value" | "id">) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={`enquiry-${id}`} className="block text-sm font-semibold">
        {label}
      </label>
      <div className="relative">
        <Icon aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground" />
        <input
          id={`enquiry-${id}`}
          name={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? `enquiry-${id}-error` : undefined}
          className={field}
          {...rest}
        />
      </div>
      {error && (
        <p id={`enquiry-${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

/** Landing-page "Send us a message" form. Posts to POST /api/v1/enquiries; the platform owner reads them in /superadmin/enquiries. */
export function ContactForm() {
  const [v, setV] = React.useState<Values>(EMPTY);
  const [errors, setErrors] = React.useState<Partial<Record<Key, string>>>({});
  const send = useMutation({ mutationFn: (body: Values) => api("/enquiries", { method: "POST", body }) });

  const set = (k: Key) => (val: string) => {
    setV((p) => ({ ...p, [k]: val }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = enquiryInput.safeParse(v);
    if (!parsed.success) {
      const next: Partial<Record<Key, string>> = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as Key;
        if (!next[k]) next[k] = issue.message;
      }
      setErrors(next);
      document.getElementById(`enquiry-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    send.mutate(v);
  }

  if (send.isSuccess) {
    return (
      <div role="status" className="flex h-full flex-col items-start justify-center gap-4 py-10">
        <CheckCircle2 aria-hidden className="size-10 text-primary" />
        <h3 className="font-display text-2xl font-bold tracking-tight">{IS_DEMO ? "Demo: nothing was sent." : "Message sent."}</h3>
        <p className="max-w-[40ch] text-base text-muted-foreground">
          {IS_DEMO
            ? "This is the sample-data demo, so the form is not connected. On a real Sankaalp site your message reaches our team straight away."
            : `Thank you, ${v.firstName}. We will reply to ${v.email} within one working day.`}
        </p>
        <Button variant="outline" onClick={() => { setV(EMPTY); send.reset(); }}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="relative grid gap-5 sm:grid-cols-2">
      <Input id="firstName" label="First name" icon={UserRound} placeholder="Enter first name" autoComplete="given-name" value={v.firstName} error={errors.firstName} onChange={set("firstName")} required />
      <Input id="lastName" label="Last name" icon={UserRound} placeholder="Enter last name" autoComplete="family-name" value={v.lastName} error={errors.lastName} onChange={set("lastName")} />
      <Input id="email" label="Email" icon={Mail} type="email" placeholder="Enter email" autoComplete="email" value={v.email} error={errors.email} onChange={set("email")} required />
      <Input id="phone" label="Phone" icon={Phone} type="tel" placeholder="Enter phone" autoComplete="tel" value={v.phone} error={errors.phone} onChange={set("phone")} />
      <Input id="instituteName" label="Institute name" icon={Building2} placeholder="Your institute" autoComplete="organization" value={v.instituteName} error={errors.instituteName} onChange={set("instituteName")} />
      <Input id="subject" label="Subject" icon={BookOpenText} placeholder="Enter subject" value={v.subject} error={errors.subject} onChange={set("subject")} />

      <div className="space-y-1.5 sm:col-span-2">
        <label htmlFor="enquiry-message" className="block text-sm font-semibold">
          Message
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={5}
          placeholder="Tell us about your institute, your batches and the exams you prepare for..."
          value={v.message}
          onChange={(e) => set("message")(e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "enquiry-message-error" : undefined}
          className={`${base} min-h-36 resize-y py-3 pl-4`}
          required
        />
        {errors.message && (
          <p id="enquiry-message-error" className="text-sm text-destructive">
            {errors.message}
          </p>
        )}
      </div>

      {/* Honeypot: hidden from people and screen readers; bots that fill every field are dropped by the API. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="enquiry-website">Website</label>
        <input id="enquiry-website" name="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={(e) => set("website")(e.target.value)} />
      </div>

      {send.error && <ErrorNote error={send.error} className="sm:col-span-2" />}

      <div className="sm:col-span-2">
        <Button type="submit" size="lg" disabled={send.isPending} className="min-w-44">
          {send.isPending ? "Sending..." : "Send message"}
        </Button>
      </div>
    </form>
  );
}
