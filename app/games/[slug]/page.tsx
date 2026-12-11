import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { GameActions } from "@/components/game-actions";
import { GamePrice } from "@/components/game-price";
import { formatDate } from "@/lib/format";
import { getAllGames, getGameBySlug } from "@/lib/games";

type GameRouteProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllGames().map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({ params }: GameRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const game = getGameBySlug(slug);

  if (!game) {
    return {
      title: "未找到游戏",
      description: "没有找到对应的游戏。",
    };
  }

  return {
    title: game.title,
    description: game.shortDescription,
  };
}

async function GameDetail({ params }: GameRouteProps) {
  const { slug } = await params;
  const game = getGameBySlug(slug);

  if (!game) {
    notFound();
  }

  return (
    <article className="mx-auto w-full max-w-6xl px-4 py-8 sm:py-12">
      <Link href="/" className="text-sm text-accent underline-offset-4 hover:underline">
        返回游戏列表
      </Link>
      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <Image
          src={game.cover}
          alt={`${game.title}的封面`}
          width={800}
          height={500}
          unoptimized
          priority
          className="h-auto w-full rounded-2xl border border-line"
        />
        <div>
          <p className="text-sm text-muted">{game.category === "free" ? "免费游戏" : "收费游戏"}</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight">{game.title}</h1>
          <p className="mt-4 text-base leading-7 text-muted">{game.shortDescription}</p>
          <div className="mt-5">
            <GamePrice game={game} large />
          </div>
          <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-muted">版本</dt>
              <dd className="mt-1">{game.version}</dd>
            </div>
            <div>
              <dt className="text-muted">发布日期</dt>
              <dd className="mt-1">{formatDate(game.publishedAt)}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-muted">支持平台</dt>
              <dd className="mt-1">{game.platforms.join("、")}</dd>
            </div>
          </dl>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="类型">
            {game.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-line px-2.5 py-1 text-xs text-muted">
                {tag}
              </li>
            ))}
          </ul>
          <GameActions game={game} />
        </div>
      </div>
      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <section aria-labelledby="description-heading">
          <h2 id="description-heading" className="text-2xl font-semibold tracking-tight">
            游戏介绍
          </h2>
          <p className="mt-4 text-base leading-7 whitespace-pre-line text-muted">{game.description}</p>
        </section>
        <section aria-labelledby="howto-heading">
          <h2 id="howto-heading" className="text-2xl font-semibold tracking-tight">
            玩法说明
          </h2>
          <p className="mt-4 text-base leading-7 whitespace-pre-line text-muted">{game.howToPlay}</p>
        </section>
      </div>
      <section className="mt-10" aria-labelledby="controls-heading">
        <h2 id="controls-heading" className="text-2xl font-semibold tracking-tight">
          操作方式
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted">{game.controls}</p>
      </section>
      {game.screenshots.length > 0 ? (
        <section className="mt-10" aria-labelledby="shots-heading">
          <h2 id="shots-heading" className="text-2xl font-semibold tracking-tight">
            游戏画面
          </h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {game.screenshots.map((shot) => (
              <li key={shot.src}>
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={800}
                  height={500}
                  unoptimized
                  className="h-auto w-full rounded-2xl border border-line"
                />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}

export default function GamePage({ params }: GameRouteProps) {
  return (
    <Suspense
      fallback={<p className="mx-auto w-full max-w-6xl px-4 py-16 text-sm text-muted">正在打开游戏详情…</p>}
    >
      <GameDetail params={params} />
    </Suspense>
  );
}
