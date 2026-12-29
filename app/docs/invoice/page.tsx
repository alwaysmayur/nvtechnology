import type { Metadata } from "next";
import { InvoiceEditor } from "@/components/docs/invoice-editor";

export const metadata: Metadata = {
  title: "Fee Invoice Generator",
  description: "Edit invoice number, date, student details, intern designation, and download as PDF.",
  robots: { index: false, follow: false },
};

export default function InvoiceDocPage() {
  return <InvoiceEditor />;
}
