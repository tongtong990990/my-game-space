import { EmptyState } from "@/components/empty-state";
import { FilterBar } from "@/components/filter-bar";
import { GameList } from "@/components/game-list";
import { parseCategory, parseQuery } from "@/lib/catalog";
import { filterGames, getAllGames } from "@/lib/games";

export async function GameCatalog({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const query = parseQuery(params.q);
  const category = parseCategory(params.category);
  const games = filterGames(getAllGames(), query, category);
  const filtering = query.length > 0 || category !== "all";
  const featured = games.filter((game) => game.featured);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:py-14">
      <FilterBar query={query} category={category} total={games.length} />
      {!filtering && featured.length > 0 ? (
        <section className="mt-12" aria-labelledby="featured-heading">
          <h2 id="featured-heading" className="text-2xl font-semibold tracking-tight">
            精选游戏
          </h2>
          <div className="mt-5">
            <GameList games={featured} featured />
          </div>
        </section>
      ) : null}
      <section className="mt-12" aria-labelledby="catalog-heading">
        <h2 id="catalog-heading" className="text-2xl font-semibold tracking-tight">
          {filtering ? "筛选结果" : "全部游戏"}
        </h2>
        <div className="mt-5">
          {games.length > 0 ? <GameList games={games} /> : <EmptyState query={query} category={category} />}
        </div>
      </section>
    </div>
  );
}
