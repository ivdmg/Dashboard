import { Header } from "@/widgets/header";
import { Skeleton } from "@/shared/ui";
import { buildSequentialIndices } from "../lib/buildSequentialIndices";

export const UserDetailLoadingSkeleton = () => (
  <div>
    <Header title="Загрузка..." />
    <div className="p-6 space-y-5">
      <Skeleton className="h-9 w-28" />
      <Skeleton className="h-20 w-full" />
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 space-y-4">
          {buildSequentialIndices(4).map((skeletonRowIndex) => (
            <Skeleton key={skeletonRowIndex} className="h-44 w-full" />
          ))}
        </div>
        <div className="space-y-4">
          {buildSequentialIndices(3).map((skeletonRowIndex) => (
            <Skeleton key={skeletonRowIndex} className="h-36 w-full" />
          ))}
        </div>
      </div>
    </div>
  </div>
);
