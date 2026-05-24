"use client";

import {
  createContext,
  type ButtonHTMLAttributes,
  type FormHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
  useContext,
  useState,
} from "react";
import { cn } from "@/lib/utils";

type DialogContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const DialogContext = createContext<DialogContextValue | null>(null);

function useDialog() {
  const context = useContext(DialogContext);
  if (!context) {
    throw new Error("Dialog components must be used inside Dialog.");
  }
  return context;
}

type DialogProps = {
  children: ReactNode;
  defaultOpen?: boolean;
};

export function Dialog({ children, defaultOpen = false }: DialogProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <DialogContext.Provider value={{ open, setOpen }}>
      {children}
    </DialogContext.Provider>
  );
}

export function DialogTrigger({
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  const { setOpen } = useDialog();

  return (
    <button
      type="button"
      className={className}
      {...props}
      onClick={() => setOpen(true)}
    />
  );
}

export function DialogContent({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  const { open, setOpen } = useDialog();

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6">
      <button
        type="button"
        aria-label="Close dialog"
        className="absolute inset-0 bg-black/50"
        onClick={() => setOpen(false)}
      />
      <div
        role="dialog"
        aria-modal="true"
        className={cn(
          "relative z-10 grid w-full max-w-lg gap-4 rounded-lg border border-zinc-200 bg-white p-6 text-zinc-950 shadow-lg",
          className,
        )}
        {...props}
      >
        <button
          type="button"
          aria-label="Close dialog"
          className="absolute right-4 top-4 rounded-sm text-zinc-500 transition hover:text-zinc-950 focus:outline-none focus:ring-2 focus:ring-teal-700"
          onClick={() => setOpen(false)}
        >
          x
        </button>
        {children}
      </div>
    </div>
  );
}

export function DialogHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("grid gap-1.5 pr-8", className)} {...props} />;
}

export function DialogTitle({
  className,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      className={cn("text-lg font-semibold leading-none tracking-normal", className)}
      {...props}
    />
  );
}

export function DialogDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("text-sm text-zinc-600", className)} {...props} />;
}

export function DialogFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      {...props}
    />
  );
}

export function DialogForm({
  onSubmit,
  ...props
}: FormHTMLAttributes<HTMLFormElement>) {
  const { setOpen } = useDialog();

  return (
    <form
      {...props}
      onSubmit={(event) => {
        onSubmit?.(event);

        if (!event.defaultPrevented) {
          setOpen(false);
        }
      }}
    />
  );
}

export function DialogClose({
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  const { setOpen } = useDialog();

  return (
    <button
      type="button"
      className={className}
      {...props}
      onClick={() => setOpen(false)}
    />
  );
}
