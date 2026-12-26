"use client";

import { ListIcon } from "@phosphor-icons/react/dist/ssr/List";
import { PhoneIcon } from "@phosphor-icons/react/dist/ssr/Phone";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { NavItem } from "@/lib/site";
import { DemoNoticeButton } from "./DemoNotice";
import { NavLinks } from "./NavLinks";

/** Menu button and drop-down panel for small screens. */
export function MobileNav({
  items,
  phone,
}: {
  items: NavItem[];
  phone: string;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close if this component is hidden or unmounted (e.g. by Activity).
  useLayoutEffect(() => () => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      // Escape in the demo notice closes only the notice, not this panel too.
      if (event.key === "Escape" && !document.querySelector("dialog[open]")) {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="flex size-12 cursor-pointer items-center justify-center rounded-full transition-colors duration-200 hover:bg-muted"
      >
        {open ? (
          <XIcon aria-hidden="true" size={26} />
        ) : (
          <ListIcon aria-hidden="true" size={26} />
        )}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-border bg-background shadow-lg"
      >
        <nav aria-label="Main" className="px-5 pt-3 pb-6">
          <NavLinks
            items={items}
            orientation="vertical"
            onNavigate={() => setOpen(false)}
          />
          <DemoNoticeButton className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 font-semibold text-on-primary transition-colors duration-200 hover:bg-primary/90">
            <PhoneIcon aria-hidden="true" size={20} />
            Call {phone}
          </DemoNoticeButton>
        </nav>
      </div>
    </div>
  );
}
