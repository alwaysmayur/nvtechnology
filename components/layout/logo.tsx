import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/data";

export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${siteConfig.name} — home`}
      className={cn(
        "group inline-flex items-center rounded-lg transition-opacity hover:opacity-90",
        className,
      )}
    >
      <Image
        src="/logo.png"
        alt={siteConfig.name}
        width={850}
        height={153}
        priority
        className="h-7 w-auto sm:h-8 dark:hidden"
      />
      <Image
        src="/logo-dark.png"
        alt={siteConfig.name}
        width={872}
        height={161}
        priority
        className="hidden h-7 w-auto sm:h-8 dark:block"
      />
    </Link>
  );
}
