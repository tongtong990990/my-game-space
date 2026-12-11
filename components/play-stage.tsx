"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { buttonStyles } from "@/lib/styles";

type FullscreenElement = HTMLElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
};

export function PlayStage({
  title,
  slug,
  playUrl,
}: {
  title: string;
  slug: string;
  playUrl: string;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [loadState, setLoadState] = useState<"checking" | "ready" | "error">(
    playUrl.startsWith("/") ? "checking" : "ready",
  );
  const [fullscreenMessage, setFullscreenMessage] = useState("");

  useEffect(() => {
    if (!playUrl.startsWith("/")) {
      return;
    }

    const controller = new AbortController();

    fetch(playUrl, { signal: controller.signal })
      .then((response) => {
        if (!controller.signal.aborted) {
          setLoadState(response.ok ? "ready" : "error");
        }
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }
        if (!controller.signal.aborted) {
          setLoadState("error");
        }
      });

    return () => controller.abort();
  }, [playUrl]);

  async function enterFullscreen() {
    const node = frameRef.current as FullscreenElement | null;
    if (!node || loadState !== "ready") {
      setFullscreenMessage("游戏还没有显示出来，暂时不能全屏。可以先在新窗口打开。");
      return;
    }

    const request = node.requestFullscreen?.bind(node) ?? node.webkitRequestFullscreen?.bind(node);
    const fullscreenEnabled = document.fullscreenEnabled || Boolean(node.webkitRequestFullscreen);

    if (!request || !fullscreenEnabled) {
      setFullscreenMessage("当前浏览器不支持全屏，可以在新窗口打开游戏。");
      return;
    }

    try {
      await request();
      setFullscreenMessage("");
    } catch {
      setFullscreenMessage("全屏未能开启，可以在新窗口打开游戏。");
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-6 sm:py-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-4 text-sm">
          <Link href={`/games/${slug}`} className="text-accent underline-offset-4 hover:underline">
            返回详情
          </Link>
          <Link href="/" className="text-muted underline-offset-4 hover:text-foreground hover:underline">
            返回列表
          </Link>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={enterFullscreen}
            disabled={loadState !== "ready"}
            className={loadState === "ready" ? buttonStyles.secondary : buttonStyles.disabled}
          >
            全屏
          </button>
          <a href={playUrl} target="_blank" rel="noopener noreferrer" className={buttonStyles.secondary}>
            在新窗口打开
          </a>
        </div>
      </div>
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
      <p className="text-sm leading-6 text-muted">如果画面一直空白，或当前浏览器不能全屏，可以使用新窗口打开。</p>
      {fullscreenMessage ? (
        <p role="status" className="text-sm leading-6 text-accent">
          {fullscreenMessage}
        </p>
      ) : null}
      <div
        ref={frameRef}
        aria-busy={loadState === "checking"}
        className="relative overflow-hidden rounded-2xl border border-line bg-[#141922] aspect-[4/3] md:aspect-video"
      >
        {loadState === "checking" ? (
          <p className="flex h-full items-center justify-center px-6 text-sm text-muted">正在加载游戏…</p>
        ) : null}
        {loadState === "error" ? (
          <div role="alert" className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-lg font-semibold">游戏画面没有加载成功</p>
            <p className="max-w-md text-sm leading-6 text-muted">地址可能无效，或游戏文件还没有放到网站里。</p>
            <a href={playUrl} target="_blank" rel="noopener noreferrer" className={buttonStyles.primary}>
              在新窗口打开
            </a>
          </div>
        ) : null}
        {loadState === "ready" ? (
          <iframe
            src={playUrl}
            title={`${title}的游戏画面`}
            className="absolute inset-0 h-full w-full border-0"
            // 允许游戏运行脚本和指针锁定，不让它改写本站页面。
            sandbox="allow-scripts allow-pointer-lock"
            allow="fullscreen; gamepad; autoplay"
            allowFullScreen
            referrerPolicy="no-referrer"
            loading="eager"
          />
        ) : null}
      </div>
    </div>
  );
}
