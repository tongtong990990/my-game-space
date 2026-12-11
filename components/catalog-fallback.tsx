export function CatalogFallback() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:py-14">
      <p className="text-sm text-muted">正在整理游戏列表…</p>
      <div aria-hidden="true" className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="aspect-[16/10] bg-white/5" />
            <div className="space-y-3 p-4">
              <div className="h-5 w-1/2 rounded bg-white/10" />
              <div className="h-4 w-full rounded bg-white/5" />
              <div className="h-4 w-2/3 rounded bg-white/5" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
