export default function SkeletonCard() {
  return (
    <div className="flex flex-col bg-brand-charcoal border border-brand-charcoal-light overflow-hidden">
      <div className="aspect-[4/3] w-full skeleton-shimmer" />
      <div className="p-5 flex flex-col gap-3">
        <div className="h-3 w-1/3 skeleton-shimmer" />
        <div className="h-5 w-2/3 skeleton-shimmer" />
        <div className="h-3 w-full skeleton-shimmer" />
        <div className="h-3 w-4/5 skeleton-shimmer" />
        <div className="mt-2 flex items-center justify-between">
          <div className="h-6 w-1/4 skeleton-shimmer" />
          <div className="h-9 w-1/3 skeleton-shimmer" />
        </div>
      </div>
    </div>
  );
}
