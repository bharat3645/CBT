"use client";

import * as React from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@cbt/ui";
import type { EnquiryStatus, EnquiryView } from "@cbt/contracts/enquiries";
import { PageHeader } from "@/components/dashboard-kit";
import { EmptyState, ErrorNote, Loading, Pill, fmtDateTime } from "@/components/ui-kit";
import { api } from "@/lib/api-client";

const KEY = ["superadmin", "enquiries"];
const FILTERS: { value: EnquiryStatus | "all"; label: string }[] = [
  { value: "new", label: "New" },
  { value: "replied", label: "Replied" },
  { value: "archived", label: "Archived" },
  { value: "all", label: "All" },
];
const tone = (s: EnquiryStatus) => (s === "new" ? "warn" : s === "replied" ? "good" : "neutral");

function useSetEnquiryStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (v: { id: string; status: EnquiryStatus }) => api<EnquiryView>(`/enquiries/${v.id}`, { method: "PATCH", body: { status: v.status } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  });
}

/** Platform owner's inbox for the landing-page contact form. */
export function EnquiriesPage() {
  const [filter, setFilter] = React.useState<EnquiryStatus | "all">("new");
  const q = useQuery({
    queryKey: [...KEY, filter],
    queryFn: () => api<EnquiryView[]>("/enquiries", { query: { status: filter === "all" ? undefined : filter } }),
  });
  const set = useSetEnquiryStatus();

  return (
    <>
      <PageHeader title="Enquiries" subtitle="Messages from the contact form on the website. Each new one is also emailed to you." />
      <div className="space-y-4">
        <div role="tablist" aria-label="Filter enquiries" className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <Button key={f.value} role="tab" aria-selected={filter === f.value} size="sm" variant={filter === f.value ? "default" : "outline"} onClick={() => setFilter(f.value)}>
              {f.label}
            </Button>
          ))}
        </div>
        {set.error && <ErrorNote error={set.error} />}
        {q.isLoading ? (
          <Loading />
        ) : q.error ? (
          <ErrorNote error={q.error} />
        ) : !q.data?.length ? (
          <EmptyState>{filter === "new" ? "No new enquiries. Messages sent from the website's contact form appear here." : "Nothing here."}</EmptyState>
        ) : (
          <ul className="grid gap-4">
            {q.data.map((e) => (
              <li key={e.id} className="stock p-5 sm:p-6" data-testid="enquiry">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-lg font-bold">
                      {[e.firstName, e.lastName].filter(Boolean).join(" ")}
                      {e.instituteName && <span className="font-semibold text-muted-foreground">, {e.instituteName}</span>}
                    </p>
                    <p className="mt-0.5 break-words text-sm text-muted-foreground">
                      <a className="text-link underline-offset-4 hover:underline" href={`mailto:${e.email}?subject=${encodeURIComponent(e.subject ? `Re: ${e.subject}` : "Your Sankaalp enquiry")}`}>
                        {e.email}
                      </a>
                      {e.phone && (
                        <>
                          {" · "}
                          <a className="text-link underline-offset-4 hover:underline" href={`tel:${e.phone.replace(/\s/g, "")}`}>
                            {e.phone}
                          </a>
                        </>
                      )}
                      {" · "}
                      {fmtDateTime(e.createdAt)}
                    </p>
                  </div>
                  <Pill tone={tone(e.status)}>{e.status[0]!.toUpperCase() + e.status.slice(1)}</Pill>
                </div>
                {e.subject && <p className="mt-4 font-semibold">{e.subject}</p>}
                <p className="mt-2 whitespace-pre-line text-base text-muted-foreground">{e.message}</p>
                <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
                  {e.status !== "replied" && (
                    <Button size="sm" disabled={set.isPending} onClick={() => set.mutate({ id: e.id, status: "replied" })}>
                      Mark replied
                    </Button>
                  )}
                  {e.status !== "archived" && (
                    <Button size="sm" variant="outline" disabled={set.isPending} onClick={() => set.mutate({ id: e.id, status: "archived" })}>
                      Archive
                    </Button>
                  )}
                  {e.status !== "new" && (
                    <Button size="sm" variant="ghost" disabled={set.isPending} onClick={() => set.mutate({ id: e.id, status: "new" })}>
                      Move back to new
                    </Button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
