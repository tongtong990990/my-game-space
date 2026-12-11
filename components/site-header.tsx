import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-background/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          {siteConfig.name}
        </Link>
        <Link
          href="/"
          className="rounded-full outline-offset-4 transition hover:opacity-90"
          aria-label={siteConfig.logoAlt}
        >
          <Image
            src={siteConfig.logo}
            alt={siteConfig.logoAlt}
            width={40}
            height={40}
            unoptimized
            className="h-10 w-10 rounded-full border border-line"
          />
        </Link>
      </div>
    </header>
  );
}
