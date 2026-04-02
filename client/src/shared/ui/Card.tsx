import type { ReactNode, HTMLAttributes } from "react";
import { cn } from "@/shared/lib/cn";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  padding?: boolean;
};

type CardTitleProps = { children: ReactNode; className?: string };

export const Card = ({
  children,
  className,
  padding = true,
  ...props
}: CardProps) => (
  <div
    className={cn(
      "bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg",
      padding && "p-5",
      className,
    )}
    {...props}
  >
    {children}
  </div>
);

export const CardTitle = ({ children, className }: CardTitleProps) => (
  <h3
    className={cn(
      "text-xs font-medium text-neutral-400 dark:text-neutral-500 uppercase tracking-wider mb-3",
      className,
    )}
  >
    {children}
  </h3>
);
