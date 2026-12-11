# 我的游戏空间

一个用来展示和发布个人游戏的网站。免费游戏可以在线试玩或下载，收费游戏展示人民币价格，并链到你自己的购买页面。

第一版不使用数据库、账号和后台。游戏资料集中写在 `data/games.ts`。

## 启动

需要 Node.js 20 或更新版本。在项目目录执行：

```bash
npm install
npm run dev
```

然后在浏览器打开 <http://localhost:3000>。

发布前可以在本机构建并预览：

```bash
npm run build
npm start
```

类型检查、代码检查和构建：

```bash
npm run typecheck
npm run lint
npm run build
```

## 修改网站名称

打开 `data/site.ts`，修改 `name`。页头、页脚和浏览器标题都会跟着变。`description`、`tagline` 和 `notice` 是首页用到的介绍文字。

顶栏右侧的用户标志也在这个文件里：把图片放到 `public/brand/`，再改 `logo` 和 `logoAlt`。路径同样以 `/` 开头，例如 `/brand/my-logo.png`。

## 新增一个游戏

打开 `data/games.ts`，复制任意一条游戏记录，改成你的内容。保存后刷新页面即可，不用改数据库。

列表按 `publishedAt` 从新到旧排列，日期写成 `2026-11-02` 这种格式。把日期改得更晚，作品会排到前面。`featured` 为 `true` 的游戏会出现在首页“精选游戏”里。

`id` 和 `slug` 都不能和已有游戏重复。`slug` 只用小写英文、数字和连字符，它会出现在网址里，例如 `/games/pixel-runner`。

`price` 的单位是人民币分，不是元：

- 免费游戏：`category` 填 `"free"`，`price` 填 `0`
- 收费游戏：`category` 填 `"paid"`，`price` 填分。`2800` 会显示为 ¥28，`2850` 会显示为 ¥28.50

不需要的 `playUrl`、`downloadUrl`、`purchaseUrl` 直接删掉。不要写成空字符串，页面会把空字符串当成配置错误。

地址只接受两种写法：站内路径以 `/` 开头，或者完整的 `http://`、`https://` 链接。

首页搜索框按游戏名称过滤，并可以和“全部 / 免费 / 收费”一起使用。筛选会写进网址，例如 `/?category=free&q=像素`，刷新或把链接发给别人都会保留。

## 替换封面、截图、游戏文件和购买链接

把文件放进 `public`，再在 `data/games.ts` 里写对应路径。`public` 里的文件会以网站根路径提供，所以 `public/covers/my-game.svg` 要写成 `/covers/my-game.svg`。

| 内容 | 建议位置 | 在数据里填写 |
| --- | --- | --- |
| 封面 | `public/covers/` | `cover` |
| 截图 | `public/screenshots/` | `screenshots`，每张都要写 `alt` |
| 在线游戏 | `public/games/游戏目录/index.html` | `playUrl: "/games/游戏目录/index.html"` |
| 下载文件 | `public/downloads/` | `downloadUrl: "/downloads/文件名"` |
| 购买页面 | 外部销售页，例如 itch.io 上你的作品页 | `purchaseUrl: "https://..."` |

封面和截图可以使用 SVG、PNG、JPG 或 WebP。请使用自己的文件，不要依赖可能打不开的外链图片。

填写 `playUrl` 后，详情页的“立即游玩”会进入 `/play/对应的 slug`。这个页面用 iframe 嵌入游戏，并提供返回、全屏和“在新窗口打开”。没有 `playUrl` 时，按钮会变成不能点击的“暂未开放游玩”。

免费游戏没有 `downloadUrl` 时，显示不能点击的“暂未开放下载”。收费游戏没有 `purchaseUrl` 时，显示不能点击的“暂未开放购买”。填了购买链接后，按钮会打开那个页面，本站不处理付款。

在线游戏默认放在沙箱里，允许运行脚本和指针锁定。如果某款游戏需要弹出窗口，或需要读写自己的本地存储，再修改 `components/play-stage.tsx` 里 iframe 的 `sandbox`。

## 现在的示例

`data/games.ts` 里有 6 款示例，免费和收费各 3 款，方便先看完整流程：

- 像素跑者：可以在线游玩，下载未开放
- 纸船漂流：可以下载 `public/downloads/paper-boat.html`，在线游玩未开放
- 灯塔夜航：游玩和下载都未开放
- 铸币迷城：购买按钮会打开 itch.io 首页，只用来演示外链，不是这款游戏的商品页
- 回声档案、轨道园艺：购买未开放

正式发布前，删掉或改掉这些示例即可。

## 已经完成的功能，以及以后要另接的服务

现在已经有：

- 首页、游戏详情、在线游玩和找不到页面时的 404
- 按名称搜索，并按免费 / 收费筛选，条件保存在网址里
- 封面、介绍、玩法、操作、平台、版本和画面展示
- 免费游戏的在线游玩和下载入口
- 收费游戏的价格展示，以及打开外部购买页面

以后如果要真正卖游戏，需要另接这些服务，当前代码里没有：

- 支付渠道和订单
- 账号、登录和购买记录
- 付款成功后的下载授权
- 数据库和后台管理

不要把支付密钥写进前端代码或 `data/games.ts`。
