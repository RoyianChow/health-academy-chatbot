import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant =
  | "default"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive";

type ButtonSize = "default" | "sm" | "icon" | "pill";

const variantClasses: Record<ButtonVariant, string> = {
  default:
    "bg-primary text-primary-foreground shadow-sm hover:bg-primary/92 focus-visible:outline-primary/35",
  secondary:
    "bg-secondary text-secondary-foreground hover:bg-secondary/85 focus-visible:outline-primary/20",
  outline:
    "border border-border bg-white text-foreground hover:bg-muted focus-visible:outline-primary/20",
  ghost:
    "bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-primary/20",
  destructive:
    "bg-red-600 text-white shadow-sm hover:bg-red-500 focus-visible:outline-red-200",
};

const sizeClasses: Record<ButtonSize, string> = {
  default: "h-11 px-4 text-[1.05rem]",
  sm: "h-9 px-3 text-[0.96rem]",
  icon: "h-10 w-10 p-0",
  pill: "h-8 rounded-full px-3 text-[0.94rem]",
};

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({
  className,
  type = "button",
  variant = "default",
  size = "default",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl font-medium transition-colors focus-visible:outline focus-visible:outline-4 disabled:pointer-events-none disabled:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      type={type}
      {...props}
    />
  );
}
