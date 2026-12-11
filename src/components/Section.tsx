import type { ReactNode } from "react";
import { Container } from "./Container";

type Tone = "default" | "muted" | "primary";

const tones: Record<Tone, string> = {
  default: "bg-background text-foreground",
  muted: "bg-muted text-foreground",
  primary: "bg-primary text-on-primary",
};

export function Section({
  children,
  labelledBy,
  id,
  tone = "default",
  className = "",
}: {
  children: ReactNode;
  /** id of the section's heading, for aria-labelledby. */
  labelledBy: string;
  id?: string;
  tone?: Tone;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`py-16 sm:py-24 ${tones[tone]} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  align = "left",
  onDark = false,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  onDark?: boolean;
}) {
  return (
    <div
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow ? (
        <p
          className={`mb-3 text-sm font-semibold tracking-[0.18em] uppercase ${
            onDark ? "text-on-primary/80" : "text-accent"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2 id={id} className="font-display text-3xl leading-tight sm:text-4xl">
        {title}
      </h2>
      {lead ? (
        <p
          className={`mt-4 text-lg leading-relaxed ${
            onDark ? "text-on-primary/85" : "text-muted-foreground"
          }`}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}
