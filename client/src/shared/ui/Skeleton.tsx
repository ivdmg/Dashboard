import { cn } from "@/shared/lib/cn";

type SkeletonProps = { className?: string };

type TableSkeletonProps = { rows?: number };

export const Skeleton = ({ className }: SkeletonProps) => (
  <div
    className={cn(
      "animate-pulse rounded-md bg-neutral-200 dark:bg-neutral-800",
      className,
    )}
  />
);

export const CardSkeleton = () => (
  <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-5 space-y-3">
    <Skeleton className="h-4 w-24" />
    <Skeleton className="h-7 w-16" />
    <Skeleton className="h-3 w-32" />
  </div>
);

export const TableSkeleton = ({ rows = 10 }: TableSkeletonProps) => (
  <div className="space-y-1.5">
    <Skeleton className="h-10 w-full" />
    {Array.from({ length: rows }).map((_, i) => (
      <Skeleton key={i} className="h-11 w-full" />
    ))}
  </div>
);

export const ChartSkeleton = () => (
  <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-5 space-y-3">
    <Skeleton className="h-4 w-32" />
    <Skeleton className="h-56 w-full" />
  </div>
);
