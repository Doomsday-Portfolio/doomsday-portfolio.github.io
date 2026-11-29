import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Magnetic } from "./magnetic";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 select-none";

const variants: Record<Variant, string> = {
  primary:
    "h-11 px-5 bg-fg text-bg hover:bg-white shadow-[0_0_0_1px_rgb(255_255_255/0.1),0_8px_30px_-8px_rgb(124_124_255/0.6)] hover:shadow-[0_0_0_1px_rgb(255_255_255/0.2),0_12px_40px_-8px_rgb(124_124_255/0.8)]",
  secondary: "h-11 px-5 glass text-fg hover:border-line-strong hover:bg-white/[0.06]",
  ghost: "h-9 px-3 text-muted hover:text-fg hover:bg-white/5",
};

interface ButtonLinkProps extends Omit<ComponentProps<typeof Link>, "className"> {
  variant?: Variant;
  className?: string;
  magnetic?: boolean;
  children: ReactNode;
}

export function ButtonLink({ variant = "primary", className, magnetic = true, children, ...props }: ButtonLinkProps) {
  const { href } = props;
  const external = typeof href === "string" && /^(https?:|mailto:|#)/.test(href);
  const el = external ? (
    <a
      href={href}
      className={cn(base, variants[variant], className)}
      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  ) : (
    <Link className={cn(base, variants[variant], className)} {...props}>
      {children}
    </Link>
  );
  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}

interface ButtonProps extends ComponentProps<"button"> {
  variant?: Variant;
}

export function Button({ variant = "primary", className, ...props }: ButtonProps) {
  return <button className={cn(base, variants[variant], className)} {...props} />;
}
