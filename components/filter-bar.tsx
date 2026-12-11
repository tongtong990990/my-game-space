import Link from "next/link";
import { catalogHref, type CatalogCategory } from "@/lib/catalog";

const options: Array<{ id: CatalogCategory; label: string }> = [
  { id: "all", label: "全部" },
  { id: "free", label: "免费" },
  { id: "paid", label: "收费" },
];

export function FilterBar({
  query,
  category,
  total,
}: {
  query: string;
  category: CatalogCategory;
  total: number;
}) {
  const filtering = query.length > 0 || category !== "all";

  return (
    <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
      <form action="/" method="get" role="search" className="flex flex-col gap-3 sm:flex-row sm:items-end">
        {category !== "all" ? <input type="hidden" name="category" value={category} /> : null}
        <div className="min-w-0 flex-1">
          <label htmlFor="q" className="text-sm font-medium">
            搜索游戏
          </label>
          <input
            id="q"
            name="q"
            type="search"
            defaultValue={query}
            maxLength={80}
            placeholder="输入游戏名称"
            autoComplete="off"
            className="mt-2 w-full rounded-xl border border-line bg-background px-3 py-2.5 text-sm placeholder:text-muted/70"
          />
        </div>
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-[#1a1308] transition hover:brightness-110 sm:w-auto"
        >
          搜索
        </button>
      </form>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <nav aria-label="按收费方式筛选">
          <ul className="flex flex-wrap gap-2">
            {options.map((option) => {
              const active = option.id === category;
              return (
                <li key={option.id}>
                  <Link
                    href={catalogHref(option.id, query)}
                    scroll={false}
                    aria-current={active ? "page" : undefined}
                    className={
                      active
                        ? "inline-flex rounded-full bg-accent px-3 py-1.5 text-sm font-semibold text-[#1a1308]"
                        : "inline-flex rounded-full border border-line px-3 py-1.5 text-sm text-muted transition hover:border-foreground/25 hover:text-foreground"
                    }
                  >
                    {option.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <p className="text-sm text-muted">共 {total} 款</p>
      </div>
      {filtering ? (
        <Link href="/" className="mt-4 inline-flex text-sm text-accent underline-offset-4 hover:underline">
          清除搜索和筛选
        </Link>
      ) : null}
    </div>
  );
}
