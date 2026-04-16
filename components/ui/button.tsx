"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group relative inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full text-sm font-semibold tracking-[-0.01em] transition-all duration-500 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-green/50 disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      variant: {
        default:
          "bg-accent-green text-[#06110b] hover:-translate-y-0.5 hover:shadow-[0_0_30px_-5px_rgba(34,197,94,0.42)] active:translate-y-0 active:scale-[0.98]",
        glow:
          "bg-accent-green text-[#06110b] hover:-translate-y-0.5 hover:shadow-[0_0_40px_-8px_rgba(34,197,94,0.52)] active:translate-y-0 active:scale-[0.98]",
        ghost:
          "border border-border bg-transparent text-muted-foreground hover:border-accent-green/35 hover:bg-accent-green/10 hover:text-foreground",
        brutal:
          "rounded-lg border-2 border-border bg-card text-foreground text-xs font-bold uppercase tracking-[0.15em] hover:border-accent-gold/45 hover:bg-accent-gold/10 hover:shadow-[0_0_30px_-8px_rgba(198,168,106,0.22)]",
      },
      size: {
        default: "h-11 px-6",
        lg: "h-12 px-8 text-[0.95rem]",
        sm: "h-9 px-4 text-xs",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
