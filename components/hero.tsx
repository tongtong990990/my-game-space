import { siteConfig } from "@/data/site";
import { buttonStyles } from "@/lib/styles";

export function Hero() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:py-24">
        <p className="text-sm font-medium text-accent">个人游戏作品</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          {siteConfig.name}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{siteConfig.tagline}</p>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">{siteConfig.notice}</p>
        <a href="#games" className={`${buttonStyles.primary} mt-8`}>
          探索游戏
        </a>
      </div>
    </section>
  );
}
