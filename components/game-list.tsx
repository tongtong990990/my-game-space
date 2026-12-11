import { GameCard } from "@/components/game-card";
import type { Game } from "@/types/game";

export function GameList({ games, featured = false }: { games: Game[]; featured?: boolean }) {
  return (
    <ul className={featured ? "grid gap-5 md:grid-cols-2" : "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"}>
      {games.map((game) => (
        <li key={game.id} className="min-w-0">
          <GameCard
            game={game}
            sizes={featured ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
          />
        </li>
      ))}
    </ul>
  );
}
