import type { Metadata } from "next";
import { CertificateEditor } from "@/components/docs/certificate-editor";

export const metadata: Metadata = {
  title: "Internship Certificate Generator",
  description: "Edit intern name, designation, and internship period and download as PDF.",
  robots: { index: false, follow: false },
};

export default function CertificateDocPage() {
  return <CertificateEditor />;
}
