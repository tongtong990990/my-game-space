export type CatalogCategory = "all" | "free" | "paid";

export function parseQuery(value: string | string[] | undefined): string {
  const raw = Array.isArray(value) ? value[0] : value;
  return raw?.trim() ?? "";
}

export function parseCategory(value: string | string[] | undefined): CatalogCategory {
  const raw = Array.isArray(value) ? value[0] : value;
  if (raw === "free" || raw === "paid") {
    return raw;
  }
  return "all";
}

export function catalogHref(category: CatalogCategory, query: string): string {
  const params = new URLSearchParams();
  const trimmed = query.trim();

  if (trimmed) {
    params.set("q", trimmed);
  }

  if (category !== "all") {
    params.set("category", category);
  }

  const search = params.toString();
  return search ? `/?${search}` : "/";
}
