import { z } from "zod";

/**
 * Contact-form enquiries from the public landing page (POST /api/v1/enquiries) and the platform owner's inbox
 * (GET/PATCH /api/v1/enquiries). Platform-scope data: no institute owns an enquiry.
 */

const trimmed = (max: number) => z.string().trim().max(max);

export const enquiryInput = z.object({
  firstName: trimmed(80).min(1, "Enter your first name"),
  lastName: trimmed(80).optional().default(""),
  email: z.string().trim().toLowerCase().email("Enter a valid email address").max(200),
  /** Optional; digits, spaces, +, -, ( ) only. */
  phone: trimmed(24)
    .regex(/^[0-9+\-() ]*$/, "Use digits, spaces and + only")
    .optional()
    .default(""),
  instituteName: trimmed(160).optional().default(""),
  subject: trimmed(160).optional().default(""),
  message: trimmed(4000).min(10, "Tell us a little more (at least 10 characters)"),
  /** Honeypot: hidden from people, filled by bots. A non-empty value is accepted and silently dropped. */
  website: z.string().max(500).optional().default(""),
});
export type EnquiryInput = z.input<typeof enquiryInput>;

export const ENQUIRY_STATUSES = ["new", "replied", "archived"] as const;
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export const enquiryStatusInput = z.object({ status: z.enum(ENQUIRY_STATUSES) });

export interface EnquiryView {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  instituteName: string;
  subject: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

/** Notification type the worker emails to every platform owner when an enquiry arrives. */
export const ENQUIRY_NOTIFICATION_TYPE = "enquiry_received";
/** notifications.institute_id value for platform-scope rows (no institute owns them). */
export const PLATFORM_SCOPE = "platform";
