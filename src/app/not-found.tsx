import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { Container } from "@/components/Container";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <Container className="flex min-h-[60dvh] flex-col items-start justify-center py-24">
      <p className="text-sm font-semibold tracking-[0.18em] text-accent uppercase">
        Page not found
      </p>
      <h1 className="mt-3 max-w-xl font-display text-4xl leading-tight sm:text-5xl">
        This table isn&apos;t set yet.
      </h1>
      <p className="mt-5 max-w-xl text-lg text-muted-foreground">
        The page you were looking for has moved or doesn&apos;t exist. Here are
        a few places to start instead.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/" variant="primary">
          Back to home
        </ButtonLink>
        <ButtonLink href="/menu" variant="outline">
          View the menu
        </ButtonLink>
      </div>
    </Container>
  );
}
