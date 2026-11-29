import Image from "next/image";
import { Mail } from "lucide-react";
import { founders, foundersIntro } from "@/lib/data";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/motion/reveal";

export function Founders() {
  return (
    <Section id="founders" aria-labelledby="founders-heading" className="pt-0 sm:pt-0 lg:pt-0">
      <SectionHeading
        id="founders-heading"
        eyebrow={foundersIntro.eyebrow}
        title={foundersIntro.title}
        description={foundersIntro.description}
      />

      <div className="mx-auto mt-12 grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2">
        {founders.map((founder, i) => (
          <Reveal key={founder.email} delay={i * 0.08}>
            <article className="group flex h-full flex-col items-center rounded-3xl border bg-card p-6 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
              <div className="relative size-28 shrink-0 overflow-hidden rounded-full border-2 border-primary/20 bg-muted ring-4 ring-brand/10 shadow-soft sm:size-32">
                <Image
                  src={founder.image}
                  alt={`${founder.name} — ${founder.role}`}
                  fill
                  sizes="128px"
                  className={`object-cover transition-transform duration-500 group-hover:scale-105 ${founder.imageClassName ?? "object-top"}`}
                />
              </div>

              <div className="mt-5 flex flex-1 flex-col items-center">
                <h3 className="text-lg font-bold text-foreground">{founder.name}</h3>
                <span className="mt-1.5 rounded-full bg-accent px-3 py-0.5 text-xs font-semibold text-accent-foreground">
                  {founder.role}
                </span>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{founder.bio}</p>
                <a
                  href={`mailto:${founder.email}`}
                  className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-muted-foreground transition-colors hover:text-brand sm:text-sm"
                >
                  <Mail className="size-3.5 shrink-0 text-brand" aria-hidden />
                  <span className="break-all">{founder.email}</span>
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
