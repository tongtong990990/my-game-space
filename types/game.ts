export type GameCategory = "free" | "paid";

export type GameScreenshot = {
  src: string;
  alt: string;
};

export type Game = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  howToPlay: string;
  cover: string;
  screenshots: GameScreenshot[];
  category: GameCategory;
  tags: string[];
  /** 人民币分。免费游戏填 0，2800 表示 28 元。 */
  price: number;
  platforms: string[];
  version: string;
  controls: string;
  playUrl?: string;
  downloadUrl?: string;
  purchaseUrl?: string;
  featured: boolean;
  /** 日期，格式 YYYY-MM-DD。列表按它从新到旧排列。 */
  publishedAt: string;
};
