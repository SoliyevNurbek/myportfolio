import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-3 py-1 text-[0.7rem] font-semibold tracking-[0.04em] transition-all duration-300",
  {
    variants: {
      variant: {
        default:
          "border border-border bg-card text-foreground",
        blue:
          "border border-accent-blue/20 bg-accent-blue/10 text-blue-300",
        green:
          "border border-accent-green/20 bg-accent-green/10 text-emerald-300",
        gold:
          "border border-accent-gold/20 bg-accent-gold/10 text-amber-300",
        violet:
          "border border-accent-violet/20 bg-accent-violet/10 text-violet-300",
        live:
          "border border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Badge({
  className,
  variant,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof badgeVariants>) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
