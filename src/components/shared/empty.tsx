import React from "react";

interface EmptyProps {
  icon?: React.ElementType;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
  showAction?: boolean;
}

export default function Empty({
  icon: Icon,
  message,
  actionLabel,
  onAction,
  showAction = false,
}: EmptyProps) {
  return (
    <div className="flex flex-col items-center gap-3 py-16 text-center">
      {Icon && (
        <Icon className="h-10 w-10 text-muted-foreground opacity-40" />
      )}

      {message && (
        <p className="text-sm text-muted-foreground max-w-md">
          {message}
        </p>
      )}

      {showAction && onAction && (
        <button
          onClick={onAction}
          className="mt-2 rounded-full border border-border bg-secondary px-5 py-2 text-xs font-semibold text-secondary-foreground hover:bg-muted transition-colors"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}