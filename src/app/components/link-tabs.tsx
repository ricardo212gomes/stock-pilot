import type { ReactNode } from "react";
import Link from "next/link";

export type LinkTabItem = {
  href: string;
  label: ReactNode;
  active?: boolean;
  className?: string;
  title?: string;
  scroll?: boolean;
};

export function LinkTabs({
  ariaLabel,
  items,
  className,
}: {
  ariaLabel: string;
  items: readonly LinkTabItem[];
  className?: string;
}) {
  const navClassName = ["statement-tabs", className].filter(Boolean).join(" ");

  return (
    <nav className={navClassName} aria-label={ariaLabel}>
      {items.map((item) => {
        const linkClassName = [
          item.active ? "statement-tab-active" : "",
          item.className ?? "",
        ].filter(Boolean).join(" ");

        return (
          <Link
            key={item.href}
            href={item.href}
            className={linkClassName || undefined}
            aria-current={item.active ? "page" : undefined}
            title={item.title}
            scroll={item.scroll}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
