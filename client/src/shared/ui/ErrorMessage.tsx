import { AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "./Button";

type ErrorMessageProps = {
  message?: string;
  onRetry?: () => void;
};

export const ErrorMessage = ({
  message = "Произошла ошибка при загрузке данных",
  onRetry,
}: ErrorMessageProps) => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    <AlertTriangle className="h-10 w-10 text-neutral-300 dark:text-neutral-600 mb-4" />
    <p className="text-sm text-neutral-500 mb-4">{message}</p>
    {onRetry && (
      <Button variant="secondary" size="sm" onClick={onRetry}>
        <RefreshCw className="h-3.5 w-3.5" /> Повторить
      </Button>
    )}
  </div>
);
