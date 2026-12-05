// Loading placeholders that match the shape of the content they stand in for,
// so the page layout shows straight away. They pulse gently (static when the
// device asks for reduced motion) and are announced once to screen readers.

export function SkeletonBlock({ className = '' }) {
    return <span className={`skeleton block ${className}`} aria-hidden="true" />;
}

// A stack of cards such as visits, adjustments or requests.
export function SkeletonCardList({ count = 3, label = 'Loading' }) {
    return (
        <div className="space-y-3" role="status" aria-label={label}>
            {Array.from({ length: count }, (_, i) => (
                <div key={i} className="card space-y-3">
                    <div className="flex gap-2">
                        <SkeletonBlock className="h-6 w-20" />
                        <SkeletonBlock className="h-6 w-16" />
                    </div>
                    <SkeletonBlock className="h-5 w-2/3" />
                    <SkeletonBlock className="h-4 w-1/3" />
                </div>
            ))}
        </div>
    );
}

// A row of summary figures followed by a list of cards.
export function SkeletonSummaryAndList({ figures = 3, count = 3, label = 'Loading' }) {
    return (
        <div className="space-y-4" role="status" aria-label={label}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {Array.from({ length: figures }, (_, i) => (
                    <div key={i} className="card-sm space-y-2">
                        <SkeletonBlock className="h-4 w-20" />
                        <SkeletonBlock className="h-7 w-28" />
                    </div>
                ))}
            </div>
            <SkeletonCardList count={count} label={label} />
        </div>
    );
}

// A patient record: header card, tabs and a content panel.
export function SkeletonRecord() {
    return (
        <div className="space-y-5" role="status" aria-label="Loading patient record">
            <SkeletonBlock className="h-10 w-40" />
            <div className="card flex flex-col sm:flex-row gap-5 sm:items-center">
                <SkeletonBlock className="h-16 w-16 rounded-full" />
                <div className="flex-1 space-y-2">
                    <SkeletonBlock className="h-7 w-56" />
                    <SkeletonBlock className="h-4 w-72 max-w-full" />
                    <div className="flex gap-2">
                        <SkeletonBlock className="h-6 w-24" />
                        <SkeletonBlock className="h-6 w-20" />
                    </div>
                </div>
            </div>
            <div className="flex gap-3 border-b border-slate-200 pb-2">
                {Array.from({ length: 5 }, (_, i) => <SkeletonBlock key={i} className="h-8 w-24" />)}
            </div>
            <SkeletonCardList count={2} label="Loading patient record" />
        </div>
    );
}

// A chart or picture area.
export function SkeletonPanel({ height = 'h-72', label = 'Loading' }) {
    return (
        <div className="space-y-3" role="status" aria-label={label}>
            <SkeletonBlock className={`${height} w-full rounded-xl`} />
            <div className="flex flex-wrap justify-center gap-3">
                {Array.from({ length: 5 }, (_, i) => <SkeletonBlock key={i} className="h-5 w-20" />)}
            </div>
        </div>
    );
}

// A grid of photo tiles.
export function SkeletonTiles({ count = 6, label = 'Loading photos' }) {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3" role="status" aria-label={label}>
            {Array.from({ length: count }, (_, i) => <SkeletonBlock key={i} className="aspect-square w-full rounded-xl" />)}
        </div>
    );
}
