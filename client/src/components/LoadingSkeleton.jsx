export function SkeletonCard({ lines = 3 }) {
  return (
    <div className="sl-card p-5 space-y-3">
      <div className="flex items-center justify-between">
        <div className="sl-skeleton h-4 w-28" />
        <div className="sl-skeleton h-9 w-9 rounded-[10px]" />
      </div>
      <div className="sl-skeleton h-7 w-16" />
      {Array.from({ length: lines - 1 }).map((_, i) => (
        <div key={i} className={`sl-skeleton h-3 ${i === lines - 2 ? 'w-2/3' : 'w-full'}`} />
      ))}
    </div>
  );
}

export function SkeletonTableRows({ rows = 4 }) {
  return (
    <div className="space-y-3 p-4">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4">
          <div className="sl-skeleton h-8 w-8 rounded-[10px] shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="sl-skeleton h-3.5 w-2/3" />
            <div className="sl-skeleton h-3 w-1/3" />
          </div>
          <div className="sl-skeleton h-6 w-20 rounded-full shrink-0" />
        </div>
      ))}
    </div>
  );
}
