import type { Metadata } from "next";
import { DocsLoginForm } from "@/components/docs/docs-login-form";

export const metadata: Metadata = {
  title: "Document Studio Login",
  description: "Authorized access required to generate official NV Technolabs LLP documents.",
  robots: { index: false, follow: false },
};

type LoginPageProps = {
  searchParams: Promise<{ next?: string | string[] }>;
};

export default async function DocsLoginPage({ searchParams }: LoginPageProps) {
  const { next } = await searchParams;
  const nextPath = Array.isArray(next) ? next[0] : next;

  return <DocsLoginForm nextPath={nextPath} />;
}
