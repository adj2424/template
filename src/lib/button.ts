export type ButtonVariant =
  | "accent"
  | "primary"
  | "outline"
  | "outline-light";

const variants: Record<ButtonVariant, string> = {
  accent: "bg-accent text-on-accent hover:bg-accent/90",
  primary: "bg-primary text-on-primary hover:bg-primary/90",
  outline:
    "border-2 border-primary text-primary hover:bg-primary hover:text-on-primary",
  "outline-light":
    "border-2 border-white text-white hover:bg-white hover:text-foreground",
};

const base =
  "group inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition-colors duration-200";

/** Classes for a pill-shaped button, shared by links and real buttons. */
export function buttonClasses(variant: ButtonVariant) {
  return `${base} ${variants[variant]}`;
}
