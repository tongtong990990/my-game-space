import { games } from "@/data/games";
import type { CatalogCategory } from "@/lib/catalog";
import type { Game } from "@/types/game";

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const datePattern = /^\d{4}-\d{2}-\d{2}$/;

let cachedGames: Game[] | null = null;

function isSafeUrl(url: string): boolean {
  if (url.startsWith("/") && !url.startsWith("//")) {
    return true;
  }

  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function assertOptionalUrl(game: Game, key: "playUrl" | "downloadUrl" | "purchaseUrl") {
  const value = game[key];
  if (value === undefined) {
    return;
  }

  if (!isSafeUrl(value)) {
    throw new Error(
      `${game.title} 的 ${key} 需要以 /、http:// 或 https:// 开头。不需要时请删掉这一项，不要留空字符串。`,
    );
  }
}

function assertGames(list: Game[]) {
  const ids = new Set<string>();
  const slugs = new Set<string>();

  for (const game of list) {
    if (!game.id.trim() || ids.has(game.id)) {
      throw new Error(`游戏 id 为空或重复：${game.id || game.title}`);
    }
    if (!slugPattern.test(game.slug) || slugs.has(game.slug)) {
      throw new Error(`${game.title} 的 slug 需要是唯一的小写英文和连字符，例如 pixel-runner。`);
    }

    ids.add(game.id);
    slugs.add(game.slug);

    if (!game.title.trim() || !game.shortDescription.trim() || !game.description.trim()) {
      throw new Error(`${game.id} 的标题和介绍不能为空。`);
    }
    if (!game.howToPlay.trim() || !game.controls.trim() || !game.version.trim()) {
      throw new Error(`${game.title} 的玩法、操作方式和版本号不能为空。`);
    }
    if (!datePattern.test(game.publishedAt)) {
      throw new Error(`${game.title} 的 publishedAt 需要写成 YYYY-MM-DD。`);
    }
    if (!Number.isInteger(game.price) || game.price < 0) {
      throw new Error(`${game.title} 的 price 需要是大于等于 0 的整数，单位是人民币分。`);
    }
    if (game.category === "free" && game.price !== 0) {
      throw new Error(`${game.title} 是免费游戏，price 应填 0。`);
    }
    if (game.category === "paid" && game.price <= 0) {
      throw new Error(`${game.title} 是收费游戏，price 需要大于 0。`);
    }
    if (game.platforms.length === 0 || game.platforms.some((item) => !item.trim())) {
      throw new Error(`${game.title} 至少填写一个支持平台。`);
    }
    if (!isSafeUrl(game.cover)) {
      throw new Error(`${game.title} 的封面地址无效。`);
    }

    for (const shot of game.screenshots) {
      if (!isSafeUrl(shot.src) || !shot.alt.trim()) {
        throw new Error(`${game.title} 的截图需要有效地址和替代文本。`);
      }
    }

    assertOptionalUrl(game, "playUrl");
    assertOptionalUrl(game, "downloadUrl");
    assertOptionalUrl(game, "purchaseUrl");
  }
}

export function getAllGames(): Game[] {
  if (!cachedGames) {
    assertGames(games);
    cachedGames = [...games].sort(
      (a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.title.localeCompare(b.title, "zh-CN"),
    );
  }

  return cachedGames;
}

export function getGameBySlug(slug: string): Game | undefined {
  return getAllGames().find((game) => game.slug === slug);
}

export function filterGames(list: Game[], query: string, category: CatalogCategory): Game[] {
  const normalized = query.trim().toLocaleLowerCase("zh-CN");

  return list.filter((game) => {
    const categoryMatches = category === "all" || game.category === category;
    const nameMatches =
      normalized.length === 0 || game.title.toLocaleLowerCase("zh-CN").includes(normalized);
    return categoryMatches && nameMatches;
  });
}
