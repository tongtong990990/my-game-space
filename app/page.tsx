import { Suspense } from "react";
import { CatalogFallback } from "@/components/catalog-fallback";
import { GameCatalog } from "@/components/game-catalog";
import { Hero } from "@/components/hero";

export default function Home({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <>
      <Hero />
      <div id="games" className="scroll-mt-24">
        <Suspense fallback={<CatalogFallback />}>
          <GameCatalog searchParams={searchParams} />
        </Suspense>
      </div>
    </>
  );
}
