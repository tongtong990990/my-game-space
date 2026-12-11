import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PlayStage } from "@/components/play-stage";
import { buttonStyles } from "@/lib/styles";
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

  if (!game.playUrl) {
    return {
      title: game.title,
      description: `${game.title}暂未开放在线游玩。`,
    };
  }

  return {
    title: `游玩${game.title}`,
    description: `在浏览器中游玩${game.title}。`,
  };
}

function PlayUnavailable({ title, slug }: { title: string; slug: string }) {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-start px-4 py-20">
      <p className="text-sm font-medium text-accent">在线游玩</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">暂未开放在线游玩</h1>
      <p className="mt-4 text-base leading-7 text-muted">{title} 还没有配置可以嵌入的游戏地址。</p>
      <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Link href={`/games/${slug}`} className={buttonStyles.primary}>
          返回详情
        </Link>
        <Link href="/" className={buttonStyles.secondary}>
          返回列表
        </Link>
      </div>
    </div>
  );
}

async function PlayContent({ params }: GameRouteProps) {
  const { slug } = await params;
  const game = getGameBySlug(slug);

  if (!game) {
    notFound();
  }

  if (!game.playUrl) {
    return <PlayUnavailable title={game.title} slug={game.slug} />;
  }

  return <PlayStage title={game.title} slug={game.slug} playUrl={game.playUrl} />;
}

export default function PlayPage({ params }: GameRouteProps) {
  return (
    <Suspense fallback={<p className="mx-auto w-full max-w-6xl px-4 py-16 text-sm text-muted">正在打开游戏…</p>}>
      <PlayContent params={params} />
    </Suspense>
  );
}
