export function ReviewCardSkeleton() {
    return (
        <div className="animate-pulse rounded-xl border border-border bg-card p-5">
            <div className="flex items-start justify-between gap-4">
                <div className="flex flex-1 items-start gap-3">
                    <div className="h-10 w-10 shrink-0 rounded-full bg-muted" />
                    <div className="flex-1 space-y-2">
                        <div className="h-4 w-1/2 rounded-md bg-muted" />
                        <div className="h-3 w-1/4 rounded-md bg-muted" />
                        <div className="h-3 w-3/4 rounded-md bg-muted" />
                    </div>
                </div>
                <div className="h-7 w-16 rounded-lg bg-muted" />
            </div>
        </div>
    );
}
