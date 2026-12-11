import { siteConfig } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>{siteConfig.name}</p>
        <p>示例内容写在 data/games.ts，资源放在 public 目录。</p>
      </div>
    </footer>
  );
}
