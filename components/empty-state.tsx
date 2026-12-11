import Link from "next/link";
import { buttonStyles } from "@/lib/styles";
import type { CatalogCategory } from "@/lib/catalog";

export function EmptyState({ query, category }: { query: string; category: CatalogCategory }) {
  let detail = "没有可显示的游戏。";

  if (query && category === "free") {
    detail = `免费游戏里没有名称包含“${query}”的作品。`;
  } else if (query && category === "paid") {
    detail = `收费游戏里没有名称包含“${query}”的作品。`;
  } else if (query) {
    detail = `没有名称包含“${query}”的游戏。`;
  } else if (category === "free") {
    detail = "目前还没有免费游戏。";
  } else if (category === "paid") {
    detail = "目前还没有收费游戏。";
  }

  return (
    <div className="rounded-2xl border border-dashed border-line px-6 py-16 text-center">
      <h3 className="text-xl font-semibold">没有找到匹配的游戏</h3>
      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">{detail}可以换一个词，或清除筛选后再看。</p>
      <Link href="/" className={`${buttonStyles.primary} mt-6`}>
        查看全部游戏
      </Link>
    </div>
  );
}
