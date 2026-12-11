import Link from "next/link";
import { buttonStyles } from "@/lib/styles";
import type { Game } from "@/types/game";

function DisabledAction({ label, reason }: { label: string; reason: string }) {
  return (
    <div className="flex max-w-sm flex-col gap-2">
      <button type="button" disabled className={buttonStyles.disabled}>
        {label}
      </button>
      <p className="text-sm leading-6 text-muted">{reason}</p>
    </div>
  );
}

function DownloadLink({ url }: { url: string }) {
  const external = /^https?:\/\//.test(url);

  return (
    <a
      href={url}
      download={external ? undefined : true}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={buttonStyles.primary}
    >
      免费下载
      {external ? <span className="sr-only">（在新窗口打开）</span> : null}
    </a>
  );
}

function FreeActions({ game }: { game: Game }) {
  return (
    <div className="flex flex-col gap-5">
      {game.playUrl ? (
        <Link href={`/play/${game.slug}`} className={buttonStyles.primary}>
          立即游玩
        </Link>
      ) : (
        <DisabledAction label="暂未开放游玩" reason="还没有填写在线游玩地址。" />
      )}
      {game.downloadUrl ? (
        <DownloadLink url={game.downloadUrl} />
      ) : (
        <DisabledAction label="暂未开放下载" reason="还没有填写下载地址。" />
      )}
    </div>
  );
}

function PaidActions({ game }: { game: Game }) {
  const external = game.purchaseUrl ? /^https?:\/\//.test(game.purchaseUrl) : false;

  return (
    <div className="flex flex-col gap-5">
      {game.purchaseUrl ? (
        <div className="flex max-w-sm flex-col gap-2">
          <a
            href={game.purchaseUrl}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className={buttonStyles.primary}
          >
            购买游戏
            {external ? <span className="sr-only">（在新窗口打开）</span> : null}
          </a>
          <p className="text-sm leading-6 text-muted">
            将打开单独配置的购买页面。这个网站不收款，也不会把你标记成已购买。
          </p>
        </div>
      ) : (
        <DisabledAction label="暂未开放购买" reason="还没有填写购买链接。" />
      )}
      {game.playUrl ? (
        <Link href={`/play/${game.slug}`} className={buttonStyles.secondary}>
          立即游玩
        </Link>
      ) : null}
      {game.downloadUrl ? <DownloadLink url={game.downloadUrl} /> : null}
    </div>
  );
}

export function GameActions({ game }: { game: Game }) {
  return (
    <section className="mt-6" aria-labelledby="acquire-heading">
      <h2 id="acquire-heading" className="text-sm font-medium text-muted">
        获取方式
      </h2>
      <div className="mt-3">{game.category === "free" ? <FreeActions game={game} /> : <PaidActions game={game} />}</div>
    </section>
  );
}
