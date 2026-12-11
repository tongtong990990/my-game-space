import type { Game } from "@/types/game";

/**
 * 网站上的全部游戏。
 * 页面按 publishedAt 从新到旧排列。
 * 新增时复制一条记录，改掉 id、slug 和文案；这两个标识在列表里都不能重复。
 * price 用人民币分：2800 表示 ¥28。免费游戏填 0。
 * 不需要的 playUrl、downloadUrl、purchaseUrl 直接删掉，不要留空字符串。
 * 地址只接受站内路径（以 / 开头）或 http/https 链接。
 */
export const games: Game[] = [
  {
    id: "pixel-runner",
    slug: "pixel-runner",
    title: "像素跑者",
    shortDescription: "示例作品。在夜间的像素街道上跳跃，躲开迎面而来的箱子。",
    description:
      "这是用来检查网站流程的示例游戏，可以直接在浏览器里玩。角色会沿着夜色街道一直跑，你要在箱子靠近前跳过去。跑得越久，速度越快，得分也越高。",
    howToPlay:
      "角色自动向前。脚挨着地面时才能起跳，空中不能连跳。撞到箱子后这一局结束，可以马上再开一局。画面左上角会显示当前得分和最佳得分。",
    cover: "/covers/pixel-runner.svg",
    screenshots: [
      {
        src: "/screenshots/pixel-runner-1.svg",
        alt: "示例画面：金色角色跳在夜路上，前方有一个箱子。",
      },
      {
        src: "/screenshots/pixel-runner-2.svg",
        alt: "示例画面：街道上连续出现两个箱子，角色贴地奔跑。",
      },
    ],
    category: "free",
    tags: ["动作", "像素"],
    price: 0,
    platforms: ["浏览器"],
    version: "1.0.0",
    controls:
      "空格键、上方向键，或点击、触摸游戏画面，都可以跳跃。也可以使用画面下方的“跳跃”按钮。游戏结束后按 R，或点击“重新开始”。",
    playUrl: "/games/pixel-runner/index.html",
    featured: true,
    publishedAt: "2026-11-02",
  },
  {
    id: "paper-boat",
    slug: "paper-boat",
    title: "纸船漂流",
    shortDescription: "示例作品。撑着一艘纸船穿过河灯，这是一个可以下载到本地的小页面。",
    description:
      "这是示例文件，用来演示免费下载。下载后用浏览器打开，就能在本地玩一小局：纸船留在河道下游，河灯从上游漂来，接住它们即可。",
    howToPlay: "让纸船对准落下的河灯。接住 5 盏就过关。错过的灯会漂出画面，不扣分。",
    cover: "/covers/paper-boat.svg",
    screenshots: [
      {
        src: "/screenshots/paper-boat-1.svg",
        alt: "示例画面：纸船漂在深色河面上，远处有几盏暖色河灯。",
      },
      {
        src: "/screenshots/paper-boat-2.svg",
        alt: "示例画面：纸船靠近河中央的一串灯火。",
      },
    ],
    category: "free",
    tags: ["休闲", "叙事"],
    price: 0,
    platforms: ["浏览器"],
    version: "0.9.0",
    controls: "键盘左右方向键，或页面上的“向左”“向右”按钮。按住按钮时纸船会持续移动。",
    downloadUrl: "/downloads/paper-boat.html",
    featured: true,
    publishedAt: "2026-10-16",
  },
  {
    id: "mint-city",
    slug: "mint-city",
    title: "铸币迷城",
    shortDescription: "示例作品。安排一座夜间铸币城的工坊、守卫和集市。",
    description:
      "这是收费游戏的示例。每个夜晚开始前，你要把有限的人手分到工坊、守卫和集市。原料不够时工坊会停工，守卫太少时订单会丢失。\n\n购买按钮目前会打开 itch.io 的首页，只为演示外链，不是这款示例游戏的商品页，也不会在这里完成付款。",
    howToPlay:
      "先看这一夜的订单和库存，再把人手分配出去。三个区域都会影响第二天的原料和收入。目前没有附带可玩的程序。",
    cover: "/covers/mint-city.svg",
    screenshots: [
      {
        src: "/screenshots/mint-city-1.svg",
        alt: "示例画面：夜间城门旁边摆着三枚金币。",
      },
      {
        src: "/screenshots/mint-city-2.svg",
        alt: "示例画面：铸币工坊的拱廊和台阶。",
      },
    ],
    category: "paid",
    tags: ["策略", "经营"],
    price: 2800,
    platforms: ["Windows", "macOS"],
    version: "1.2.0",
    controls: "计划使用鼠标点击安排人手。当前只能查看介绍，并试用购买按钮打开的示例外链。",
    purchaseUrl: "https://itch.io",
    featured: true,
    publishedAt: "2026-09-21",
  },
  {
    id: "echo-archive",
    slug: "echo-archive",
    title: "回声档案",
    shortDescription: "示例作品。在会回应你的档案库里，拼回一段被拆开的回忆。",
    description:
      "这是收费游戏的示例，购买链接还没有填写。档案库会用回声回答问题，房间里散落着录音、照片和便条，需要把同一段回忆的物件放到一起。",
    howToPlay:
      "在房间之间寻找能拿起的档案。把属于同一段回忆的三件物品放在同一张桌上，档案库会播完那段录音。现在还不能购买或游玩。",
    cover: "/covers/echo-archive.svg",
    screenshots: [
      {
        src: "/screenshots/echo-archive-1.svg",
        alt: "示例画面：叠放的档案卡片旁边有一圈回声。",
      },
      {
        src: "/screenshots/echo-archive-2.svg",
        alt: "示例画面：两张档案卡被细圆环连在一起。",
      },
    ],
    category: "paid",
    tags: ["冒险", "叙事"],
    price: 4600,
    platforms: ["Windows"],
    version: "1.0.1",
    controls: "计划同时支持鼠标和键盘。购买入口未配置，所以购买按钮不能点击。",
    featured: true,
    publishedAt: "2026-08-08",
  },
  {
    id: "lighthouse-night",
    slug: "lighthouse-night",
    title: "灯塔夜航",
    shortDescription: "示例作品。在雾里调整灯塔的光束，把船引回港口。入口尚未开放。",
    description:
      "这是只用来展示的示例。浓雾遮住了航道，灯塔要按船的位置切换光束角度。当前没有放入可玩文件，也没有下载包。",
    howToPlay: "根据船的鸣笛选择光束的高低。连续偏航三次后，需要从头再校对一次。正式版本还没放到这个网站上。",
    cover: "/covers/lighthouse-night.svg",
    screenshots: [
      {
        src: "/screenshots/lighthouse-night-1.svg",
        alt: "示例画面：雾中的灯塔射出一道窄光。",
      },
      {
        src: "/screenshots/lighthouse-night-2.svg",
        alt: "示例画面：海面上有一艘小船，光束扫过水面。",
      },
    ],
    category: "free",
    tags: ["解谜", "氛围"],
    price: 0,
    platforms: ["Windows", "macOS"],
    version: "0.3.0",
    controls: "计划使用鼠标点击灯塔，以及方向键微调角度。现在没有可以操作的程序。",
    featured: false,
    publishedAt: "2026-06-19",
  },
  {
    id: "orbit-garden",
    slug: "orbit-garden",
    title: "轨道园艺",
    shortDescription: "示例作品。照料缓慢旋转的空间站温室，让发光的植物活过这一圈。",
    description:
      "这是收费游戏的示例，购买链接还没有填写。环形温室会自己转动，植物对光照很敏感，水也只能在站内循环。",
    howToPlay: "把植物移到合适的光照带，并在水箱见底之前回收冷凝水。撑过完整的一圈旋转就算照料成功。目前不能购买。",
    cover: "/covers/orbit-garden.svg",
    screenshots: [
      {
        src: "/screenshots/orbit-garden-1.svg",
        alt: "示例画面：环形空间站温室里长着几株植物。",
      },
      {
        src: "/screenshots/orbit-garden-2.svg",
        alt: "示例画面：一株植物靠近圆形舷窗。",
      },
    ],
    category: "paid",
    tags: ["模拟", "休闲"],
    price: 1800,
    platforms: ["Windows", "浏览器"],
    version: "0.8.2",
    controls: "计划使用鼠标拖拽植物和水箱。购买入口未开放。",
    featured: false,
    publishedAt: "2026-04-11",
  },
];
