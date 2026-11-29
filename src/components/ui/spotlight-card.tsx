"use client";

import type { ComponentProps, PointerEvent } from "react";
import { cn } from "@/lib/utils";

/** Glass card with a border highlight that follows the cursor. */
export function SpotlightCard({ className, children, ...props }: ComponentProps<"div">) {
  function onMove(e: PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  }
  return (
    <div onPointerMove={onMove} className={cn("glass spotlight rounded-2xl", className)} {...props}>
      {children}
    </div>
  );
}
