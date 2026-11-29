"use client";

import { useEffect, useRef, type ComponentProps } from "react";

/** Horizontal scroller that starts at the right edge (most recent data). */
export function ScrollToEnd(props: ComponentProps<"div">) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.scrollLeft = ref.current.scrollWidth;
  }, []);
  return <div ref={ref} {...props} />;
}
