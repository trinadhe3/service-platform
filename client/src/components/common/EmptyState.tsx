import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export default function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-dashed p-8 text-center">
      <svg viewBox="0 0 260 180" className="mb-5 h-36 w-full" role="img" aria-label="Empty state illustration">
        <rect x="30" y="35" width="200" height="110" rx="16" fill="#e2e8f0" />
        <circle cx="85" cy="90" r="20" fill="#6366f1" opacity="0.85" />
        <rect x="120" y="75" width="80" height="10" rx="5" fill="#94a3b8" />
        <rect x="120" y="95" width="56" height="10" rx="5" fill="#cbd5e1" />
      </svg>
      <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">{title}</h3>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{description}</p>
      {actionLabel ? (
        <Button className="mt-5" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
