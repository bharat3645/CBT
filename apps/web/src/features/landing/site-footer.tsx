import Link from "next/link";
import { Wordmark } from "@/components/stationery";

type Cta = { href: string; label: string };

export function SiteFooter({ primary }: { primary: Cta }) {
  const columns: { title: string; links: { href: string; label: string; route?: boolean }[] }[] = [
    {
      title: "Product",
      links: [
        { href: "#how-it-works", label: "How it works" },
        { href: "#features", label: "Features" },
        { href: "#faq", label: "FAQ" },
      ],
    },
    {
      title: "Company",
      links: [
        { href: "#team", label: "Vision and team" },
        { href: "#contact", label: "Contact" },
      ],
    },
    {
      title: "Account",
      links: [
        { href: "/login", label: "Log in", route: true },
        { href: primary.href, label: primary.label, route: true },
      ],
    },
  ];

  return (
    <footer className="board">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))]">
        <div>
          <Wordmark tone="board" className="text-sidebar-foreground" />
          <p className="mt-4 max-w-[32ch] text-sm text-sidebar-muted">Online tests, results and reports for coaching institutes preparing students for entrance exams.</p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <p className="text-sm font-semibold text-sidebar-foreground">{col.title}</p>
            <ul className="mt-3 grid gap-2 text-sm text-sidebar-muted">
              {col.links.map(({ href, label, route }) => (
                <li key={label}>
                  {route ? (
                    <Link href={href} className="transition-colors hover:text-sidebar-foreground">
                      {label}
                    </Link>
                  ) : (
                    <a href={href} className="transition-colors hover:text-sidebar-foreground">
                      {label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-sidebar-border">
        <p className="wrap py-5 text-sm text-sidebar-muted">© {new Date().getFullYear()} Sankaalp. All rights reserved.</p>
      </div>
    </footer>
  );
}
