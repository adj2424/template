"use client";

import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { DemoCredit } from "@/content/types";
import { buttonClasses } from "@/lib/button";

/** What the guest did to open the notice; it changes the explanation. */
type Reason = "contact" | "inquiry";

const explanations: Record<Reason, string> = {
  contact: "so this link doesn't go anywhere",
  inquiry: "so your inquiry wasn't sent",
};

const DemoNoticeContext = createContext<(reason: Reason) => void>(() => {});

/** Returns a stable function that opens the demo notice. */
export const useDemoNotice = () => useContext(DemoNoticeContext);

/**
 * Holds the demo notice: a dialog saying this is a demo site and how to reach
 * whoever built it. It opens in place of calling, emailing or getting
 * directions to the fictional restaurant, and after an event inquiry.
 */
export function DemoNoticeProvider({
  restaurantName,
  credit,
  children,
}: {
  restaurantName: string;
  credit: DemoCredit;
  children: ReactNode;
}) {
  const [reason, setReason] = useState<Reason>("contact");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const bodyId = useId();
  const pathname = usePathname();

  const open = useCallback((nextReason: Reason) => {
    setReason(nextReason);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  // The dialog lives in the layout, so the browser's back button would
  // otherwise leave it open over the previous page.
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  return (
    <DemoNoticeContext value={open}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        aria-describedby={bodyId}
        // The content fills the dialog, so a click on the dialog itself
        // landed on the backdrop.
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl bg-card text-foreground shadow-xl backdrop:bg-foreground/60 motion-safe:transition-[opacity,scale] motion-safe:duration-200 motion-safe:starting:open:scale-95 motion-safe:starting:open:opacity-0"
      >
        <div className="relative p-6">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="absolute top-3 right-3 flex size-11 cursor-pointer items-center justify-center rounded-full transition-colors duration-200 hover:bg-muted"
          >
            <XIcon aria-hidden="true" size={22} />
            <span className="sr-only">Close</span>
          </button>
          <h2 id={titleId} className="pr-10 font-display text-2xl">
            This is a demo site
          </h2>
          <p id={bodyId} className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {restaurantName} isn&apos;t a real restaurant,{" "}
            {explanations[reason]}. You can reach us at{" "}
            <a
              href={`mailto:${credit.email}`}
              className="underline underline-offset-4 transition-colors duration-200 hover:text-foreground"
            >
              {credit.email}
            </a>
            .
          </p>
          <div className="mt-5 border-t border-border pt-5">
            <p className="text-center text-sm">Designed and developed by</p>
            <a
              href={credit.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-2 w-full ${buttonClasses("accent")}`}
            >
              {/* The arrow hangs off the name, so the name alone is centered.
                  Its size and offset match the font's capital letters. */}
              <span className="relative font-display text-2xl leading-none font-normal">
                {credit.name}
                <ArrowUpRightIcon
                  aria-hidden="true"
                  size="1.1em"
                  className="absolute top-[0.56em] left-full ml-1 -translate-y-1/2"
                />
              </span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </dialog>
    </DemoNoticeContext>
  );
}

/** Stands in for a phone, email or directions link: opens the demo notice. */
export function DemoNoticeButton({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const openDemoNotice = useDemoNotice();
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => openDemoNotice("contact")}
      className={`cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
}
