import Image from "next/image";
import Link from "next/link";
import { GamePrice } from "@/components/game-price";
import type { Game } from "@/types/game";

export function GameCard({
  game,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}: {
  game: Game;
  sizes?: string;
}) {
  return (
    <article className="h-full">
      <Link
        href={`/games/${game.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-200 hover:border-accent/50 motion-safe:hover:-translate-y-1"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={game.cover}
            alt={`${game.title}的封面`}
            fill
            unoptimized
            sizes={sizes}
            className="object-cover transition duration-300 motion-safe:group-hover:scale-[1.03]"
          />
          <div className="absolute top-3 left-3">
            <GamePrice game={game} />
          </div>
        </div>
        <div className="flex flex-1 flex-col p-4">
          <h3 className="text-lg font-semibold tracking-tight">{game.title}</h3>
          <p className="mt-2 line-clamp-2 flex-1 text-sm leading-6 text-muted">{game.shortDescription}</p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="类型">
            {game.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-line px-2.5 py-1 text-xs text-muted">
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </Link>
    </article>
  );
}
