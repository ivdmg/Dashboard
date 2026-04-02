import { Inbox } from "lucide-react";

type EmptyStateProps = { message?: string };

export const EmptyState = ({
  message = "Нет данных для отображения",
}: EmptyStateProps) => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    <Inbox className="h-12 w-12 text-neutral-300 dark:text-neutral-700 mb-3" />
    <p className="text-sm text-neutral-400">{message}</p>
  </div>
);
