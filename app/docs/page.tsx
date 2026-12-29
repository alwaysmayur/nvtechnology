import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileBadge, FileSpreadsheet, FileText, LogOut } from "lucide-react";
import { logoutDocsAdmin } from "@/app/actions/docs-auth";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Document Generator",
  description: "Edit and download Internship Certificates, Offer / Appointment Letters, and Fee Invoices as PDF.",
  robots: { index: false, follow: false },
};

const templates = [
  {
    title: "Internship Certificate",
    description:
      "Customize intern full name, intern designation, duration, and internship period, then download as a signed A4 PDF.",
    href: "/docs/certificate",
    icon: FileBadge,
    fields: ["Intern Name", "Designation (Intern)", "Period of Internship"],
  },
  {
    title: "Offer / Appointment & Recommendation Letter",
    description:
      "Switch between Offer / Appointment Letter and Letter of Recommendation. Edit generate date, name, email, and designation.",
    href: "/docs/offer-letter",
    icon: FileText,
    fields: ["Generate Date", "Candidate Name", "Email", "Designation (Intern)"],
  },
  {
    title: "Fee Invoice / Receipt",
    description:
      "Edit invoice number, invoice date, student name, intern designation, college name, phone, email, and fee amount.",
    href: "/docs/invoice",
    icon: FileSpreadsheet,
    fields: ["Invoice No. & Date", "Student Name & Designation", "College, Phone & Email"],
  },
];

export default function DocsHubPage() {
  return (
    <>
      <PageHero
        breadcrumb="Docs"
        eyebrow="Document Studio"
        title="Edit & Download Official Documents"
        description="Choose a template below to customize details in real time and download a clean, print-ready A4 PDF."
      >
        <form action={logoutDocsAdmin}>
          <Button type="submit" variant="outline">
            <LogOut className="size-4" aria-hidden />
            Sign Out
          </Button>
        </form>
      </PageHero>
      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          {templates.map(({ title, description, href, icon: Icon, fields }) => (
            <article
              key={href}
              className="flex flex-col justify-between rounded-2xl border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-card"
            >
              <div>
                <span className="grid size-12 place-items-center rounded-xl bg-accent text-accent-foreground">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h2 className="mt-5 text-xl font-bold text-foreground">{title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {fields.map((f) => (
                    <li
                      key={f}
                      className="rounded-full border bg-muted/50 px-2.5 py-0.5 text-xs font-medium text-foreground/80"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <Button asChild className="mt-7 w-full">
                <Link href={href}>
                  Open Editor
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </Button>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
