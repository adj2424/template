import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "accent" | "primary" | "outline" | "light" | "outline-light";

const variants: Record<Variant, string> = {
  accent: "bg-accent text-on-accent hover:bg-accent/90",
  primary: "bg-primary text-on-primary hover:bg-primary/90",
  outline:
    "border-2 border-primary text-primary hover:bg-primary hover:text-on-primary",
  light: "bg-background text-foreground hover:bg-muted",
  "outline-light":
    "border-2 border-white text-white hover:bg-white hover:text-foreground",
};

const base =
  "inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition-colors duration-200";

/**
 * A link styled as a button. Internal paths use next/link; tel:, mailto: and
 * external URLs render a plain anchor.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  );
}
