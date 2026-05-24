import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "default" | "outline" | "ghost" | "destructive";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

export function buttonVariants(variant: ButtonVariant = "default") {
  return cn(
    "inline-flex h-9 items-center justify-center rounded-md px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 disabled:pointer-events-none disabled:opacity-50",
    variant === "default" && "bg-zinc-950 text-white hover:bg-teal-800",
    variant === "outline" &&
      "border border-zinc-200 bg-white text-zinc-950 hover:bg-zinc-100",
    variant === "ghost" && "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950",
    variant === "destructive" &&
      "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-600",
  );
}

export function Button({
  className,
  variant = "default",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants(variant), className)}
      {...props}
    />
  );
}
