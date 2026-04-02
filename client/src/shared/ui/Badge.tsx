import { cn } from "@/shared/lib/cn";

type Variant = "success" | "danger" | "warning" | "info" | "neutral";

type BadgeProps = {
  variant?: Variant;
  children: React.ReactNode;
  className?: string;
  dot?: boolean;
};

const variants: Record<Variant, { bg: string; text: string; dot: string }> = {
  success: {
    bg: "bg-emerald-50 dark:bg-emerald-950/40",
    text: "text-emerald-600 dark:text-emerald-400",
    dot: "bg-emerald-500",
  },
  danger: {
    bg: "bg-red-50 dark:bg-red-950/40",
    text: "text-red-600 dark:text-red-400",
    dot: "bg-red-400",
  },
  warning: {
    bg: "bg-amber-50 dark:bg-amber-950/40",
    text: "text-amber-600 dark:text-amber-400",
    dot: "bg-amber-500",
  },
  info: {
    bg: "bg-blue-50 dark:bg-blue-950/40",
    text: "text-blue-600 dark:text-blue-400",
    dot: "bg-blue-500",
  },
  neutral: {
    bg: "bg-neutral-100 dark:bg-neutral-800",
    text: "text-neutral-500 dark:text-neutral-400",
    dot: "bg-neutral-400",
  },
};

export const Badge = ({
  variant = "neutral",
  children,
  className,
  dot = false,
}: BadgeProps) => {
  const v = variants[variant];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium",
        v.bg,
        v.text,
        className,
      )}
    >
      {dot && <span className={cn("h-1.5 w-1.5 rounded-full", v.dot)} />}
      {children}
    </span>
  );
};
