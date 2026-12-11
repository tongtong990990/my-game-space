import type { Metadata } from "next";
import Link from "next/link";
import { buttonStyles } from "@/lib/styles";

export const metadata: Metadata = {
  title: "页面不存在",
};

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-start px-4 py-24">
      <p className="text-sm font-medium text-accent">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">没有找到这个页面</h1>
      <p className="mt-4 text-base leading-7 text-muted">
        游戏可能还没发布，或者链接里的名称写错了。可以回到列表再找一次。
      </p>
      <Link href="/" className={`${buttonStyles.primary} mt-8`}>
        回到游戏列表
      </Link>
    </div>
  );
}
