import type { Game } from "@/types/game";
import { formatPrice } from "@/lib/format";

export function GamePrice({ game, large = false }: { game: Game; large?: boolean }) {
  const free = game.category === "free";
  const label = free ? "免费" : formatPrice(game.price);

  if (large) {
    return <p className={free ? "text-3xl font-semibold text-free" : "text-3xl font-semibold text-accent"}>{label}</p>;
  }

  return (
    <span
      className={
        free
          ? "inline-flex rounded-full bg-[#1a2b24] px-2.5 py-1 text-xs font-semibold text-free"
          : "inline-flex rounded-full bg-[#2c2418] px-2.5 py-1 text-xs font-semibold text-accent"
      }
    >
      {label}
    </span>
  );
}
