"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Download, FileBadge, FileSpreadsheet, FileText, LoaderCircle, LogOut, Printer } from "lucide-react";
import { logoutDocsAdmin } from "@/app/actions/docs-auth";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";

const docTabs = [
  { label: "Certificate", href: "/docs/certificate", icon: FileBadge },
  { label: "Offer / Appointment", href: "/docs/offer-letter", icon: FileText },
  { label: "Invoice", href: "/docs/invoice", icon: FileSpreadsheet },
];

type DocEditorShellProps = {
  title: string;
  description: string;
  onDownloadPdf: () => Promise<void>;
  downloading: boolean;
  form: React.ReactNode;
  preview: React.ReactNode;
};

export function DocEditorShell({
  title,
  description,
  onDownloadPdf,
  downloading,
  form,
  preview,
}: DocEditorShellProps) {
  const pathname = usePathname();

  return (
    <section className="min-h-screen bg-muted/30 pt-24 pb-16 print:bg-white print:pt-0 print:pb-0">
      <Container className="print:max-w-none print:px-0">
        {/* Top bar (hidden when printing) */}
        <div className="mb-8 flex flex-col gap-4 border-b pb-6 print:hidden">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <Link
                href="/docs"
                className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft className="size-3.5" />
                All Document Templates
              </Link>
              <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{title}</h1>
              <p className="mt-1 text-sm text-muted-foreground">{description}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                type="button"
                variant="outline"
                onClick={() => window.print()}
              >
                <Printer className="size-4" aria-hidden />
                Print
              </Button>
              <Button
                type="button"
                onClick={onDownloadPdf}
                disabled={downloading}
              >
                {downloading ? (
                  <>
                    <LoaderCircle className="size-4 animate-spin" aria-hidden />
                    Generating PDF…
                  </>
                ) : (
                  <>
                    <Download className="size-4" aria-hidden />
                    Download PDF
                  </>
                )}
              </Button>
              <form action={logoutDocsAdmin}>
                <Button type="submit" variant="ghost" size="icon" title="Sign out" aria-label="Sign out">
                  <LogOut className="size-4" aria-hidden />
                </Button>
              </form>
            </div>
          </div>

          {/* Route switcher */}
          <nav aria-label="Document templates" className="flex flex-wrap gap-2">
            {docTabs.map(({ label, href, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors",
                    active
                      ? "border-primary bg-primary text-primary-foreground shadow-xs"
                      : "bg-background text-muted-foreground hover:bg-accent hover:text-foreground"
                  )}
                >
                  <Icon className="size-4" aria-hidden />
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Editor + Live A4 Preview */}
        <div className="grid gap-8 lg:grid-cols-[380px_minmax(0,1fr)] lg:items-start print:block">
          {/* Left Form Panel */}
          <div className="rounded-2xl border bg-card p-6 shadow-soft print:hidden">
            <h2 className="text-base font-semibold text-foreground">Edit Document Details</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Changes update the live preview immediately. Click Download PDF when ready.
            </p>
            <div className="mt-5 grid gap-4">{form}</div>
          </div>

          {/* Right Live A4 Preview */}
          <div className="overflow-x-auto pb-4 print:overflow-visible print:pb-0">
            <div className="mx-auto w-[794px] min-h-[1123px] rounded-xl border bg-white text-slate-900 shadow-card print:w-full print:rounded-none print:border-none print:shadow-none">
              {preview}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
