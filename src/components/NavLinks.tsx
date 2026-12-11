"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/lib/site";

/** Site navigation links; marks the current page with aria-current. */
export function NavLinks({
  items,
  orientation = "horizontal",
  onNavigate,
}: {
  items: NavItem[];
  orientation?: "horizontal" | "vertical";
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <ul
      className={
        orientation === "horizontal"
          ? "flex items-center gap-1"
          : "flex flex-col gap-1"
      }
    >
      {items.map((item) => {
        const current =
          pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onNavigate={onNavigate}
              aria-current={current ? "page" : undefined}
              className={`flex min-h-11 items-center rounded-full px-4 font-semibold transition-colors duration-200 hover:bg-muted aria-[current=page]:text-accent ${
                orientation === "vertical" ? "text-lg" : ""
              }`}
            >
              {item.label}
              {current ? (
                <span
                  aria-hidden="true"
                  className="ml-2 size-1.5 rounded-full bg-accent"
                />
              ) : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
