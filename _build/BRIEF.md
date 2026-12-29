# 给 Claude Code 的施工说明：AURA 研究站

这个文件夹就是做好的整站，双击 `index.html` 能看，不用服务器，也不用安装任何东西。你要做的是把它换进 aura-quantitative-website 仓库、放上线，以后再往里加研究。一次只做一步，在新分支上做，每步单独提交，合并前给我看。

## 站里有什么
| 页面 | 文件 | 内容 |
|---|---|---|
| 首页 | `index.html` | 一片海，每个想法是一条船，没通过的往下沉。船、说明和海的深浅都从 `studies/list.js` 来 |
| 研究清单 | `folio.html` | 全部研究，也从 `studies/list.js` 来 |
| 研究方法 | `method.html` | 怎么测、五条及格线、印章的意思、二十次猜涨跌的小游戏 |
| 联系 | `contact.html` | 邮箱 |
| 找不到页面 | `404.html` | 打错网址时 Cloudflare 自动显示它。链接都从 `/` 开始，双击打开时没有样式是正常的 |
| 第 01 篇 | `studies/01.html` | One company, two prices，Not passed |
| 第 02 篇 | `studies/02.html` | The next five minutes，Marginal |
| 第 03 篇 | `studies/03.html` | Two companies, one trade，Not passed |
| 第 04 篇 | `studies/04.html` | The price of a long shot，Not passed |
| 第 05 篇 | `studies/05.html` | The next candle，Not passed |
| 第 06 篇 | `studies/06.html` | After the push，Not passed |
| 小世界 | `worlds/01.html` 到 `06.html` | 每篇一个，在数据文件里用 `world` 指过去，源码不在这个仓库里。从第 04 篇起，先找一幅公有领域的名画，再照画复刻场景，出处写在 `world` 的 `after` 里 |
| 首页的小世界 | `worlds/shore.html` | 岩石海岸，海蓝色，数字来自第 04 篇 |

`site.css`、`site.js` 全站共用，`home.js` 只管首页那片海。`studies/01.js` 到 `06.js` 是每篇的文字和数字。`_build/` 是这份说明、加研究用的空白模板和刻版脚本，不属于网站。脚本开头的路径是做图时那台机器的，用之前改成你的；原图要从下面图片表里的博物馆页面重新下载。

## 不能破的规矩
- 全站只用英文，句子短，用普通词。
- 每个数字都来自真实的结果文件。不写随机数，不手写收益。唯一的随机数是研究方法页的小游戏，页面上写明了图是随机走出来的。
- 公开页面不放原始股价、指数点位、账户大小、持仓、个人交易和券商名字。第 01、03 篇里的 $10,000 只是计算用的例子。
- API 密钥只放本地 `.env` 并写进 `.gitignore`。这个站不需要任何密钥。
- 没通过的研究和通过的放在一起，一样显眼。
- 保持纯 HTML、CSS、JS，双击能打开。不要用 `fetch`，本地打开会失败。
- 尊重系统的「减少动态效果」。

## 第一步：换进仓库
1. 开新分支，把这个文件夹里的内容放到仓库根目录，`_build/` 一起放。
2. 旧页面全部撤下：`research.html`、`strategies.html`、`quant.html`、`studio.html`、`archive.html`，还有它们的 `styles.css`、`main.js`、`pages.js`、`quant.js`、`archive.js`、`localization-extra.js`、`market-localization.js`。里面有虚构机构的说法、写死的收益和随机行情。
3. `public/` 新站一张都没引用。删之前列清单给我看，我同意后再删。其中 `landscape-reference`、`cliff-house`、`market-horizon`、`mountain-village` 四张带头条水印，不要再用。
4. README 改成介绍这个研究站，可以中英都写。

验收：全仓库搜不到 `18.42`、`1.84`、`hello@aura01.studio`。电脑和手机宽度都没有横向滚动，每个链接都能点开。

## 第二步：放上线
这一步等我说可以再做。
1. 仓库是公开的，用 GitHub Pages 最省事：Settings，Pages，选 main 分支根目录。名字以下划线开头的文件夹默认不会放上去，所以 `_build/` 不会出现在网站里。
2. 有了正式网址后，把每个页面 `og:image` 的相对路径换成完整网址，不然分享到 X 时没有配图。
3. 用真手机打开首页和三篇研究各看一遍，第 01 篇拖一下裂口，第 02、03 篇按一遍按钮。

## 怎么加一篇研究
以第 07 篇为例（模板文件名还写着 04，复制时改成 07），改四处，不用动别的代码。
1. `studies/list.js`：在最上面加一项。首页的船、清单和计数会自己更新。
   ```js
   {id:"07",title:"...",status:"failed",ink:"olive",updated:"1 January 2027",
    line:"One sentence about the question.",
    page:"studies/07.html",plate:"print",print:"img/study-07.webp",
    art:{by:"Painter",title:"Painting",year:"1700",url:"https://..."}},
   ```
   还在测的写 `status:"progress"`，去掉 `updated`、`page`、`plate`、`print`、`art`，不写任何数字。
2. 把 `_build/new-study/04.html` 复制成 `studies/07.html`，换掉标题和那句结论。
3. 把 `_build/new-study/04.js` 复制成 `studies/07.js`，填文字和数字。
4. 图放 `img/study-07.webp`，单张 600 KB 以内。分享图放 `img/share-07.jpg`，1200 × 630。

每段的 `type` 决定怎么画：`text` 文字，`list` 清单，`bars` 结果对及格线，`strips` 每组参数一条，`ranges` 平均值和范围，`marks` 五条及格线，`shares` 百分之几，`years` 每年一条，`print` 整幅图，`race` 一幅画按百分比上色，`candle` 烛光照多远，`glide` 滑冰者停在哪里。照 01 到 06 的数据文件抄格式。

最好让研究的真实数据推动画面，像前三篇那样，那就在 `site.js` 的 `FIG` 里加一种新画法，并在页面上写明哪些是真实比例、哪些只是示意。

状态怎么定：`passed` 五条全过；`marginal` 扣完成本赚钱，但有一条以上没过或没测；`failed` 扣完成本不赚钱，或没到自己事先定的线。五条及格线是初稿，写在 `method.html`，从第 04 篇起用：
1. 测试期扣完成本，所有参数的中位数为正。
2. 至少七成参数赚钱。
3. 成本加到 1.5 倍仍为正。
4. 至少 30 笔。
5. 按月收益的 t 值至少 2。

排好的顺序：07 足球比赛价格和交易所赔率，08 预测市场买齐所有结果，09 十个月均线切换。没有结果之前不建页。

## 怎么换一篇的颜色
- 改 `studies/list.js` 里那篇的 `ink`。六个颜色已经用在 01 到 06，也可以在同一个文件的 `inks` 里加新的。
- 每个颜色三个值：版画和船帆、纸上的小字和链接、蓝海上的字。小字对纸底的对比度要到 4.5。
- 不要用红、蓝、黑、灰。红色只给 Not passed 和亏损，蓝色是网站自己的颜色。
- 图表、链接、船帆、第 02 篇的水、第 03 篇的条都会自己跟着变。第 01 篇水面的颜色在图片里，要跑一次 `_build/scripts/ink.py`，脚本开头的路径先改成你的。

## 图片和来源
规矩：每张图从一幅名画出发，只用过了版权期、博物馆自己的页面标着公有领域或 CC0 的画，页面上写画名、画家、年份和馆藏。第 01、02 篇是例外，用的是 AI 生成的图，页面上写着 Picture made with AI。

| 用在哪 | 文件（在 `img/`） | 来源 |
|---|---|---|
| 首页的船和沉船 | `galleon` `wreck` `bare` `boat` `hulk` 各三张 | Hendrick Cornelisz Vroom, A Fleet at Sea, 1614。National Gallery of Art, Washington, 2021.97.1。公有领域。nga.gov/artworks/157388-fleet-sea |
| 首页的小船 | `harbour` | 同一幅的一角 |
| 联系页 | `lady-writing` | Johannes Vermeer, A Lady Writing, c. 1665。National Gallery of Art, Washington, 1962.10.1。美术馆开放数据里标着 openaccess。nga.gov/artworks/46437-lady-writing |
| 找不到页面 | `adrift` | Thomas Cole, The Voyage of Life: Manhood, 1842。National Gallery of Art, Washington, 1971.16.3。美术馆开放数据里标着 openaccess。nga.gov/artworks/52452-voyage-life-manhood。刻版脚本 `_build/scripts/boat.py` |
| 首页远处的城 | `city` | Thomas Cole, View of Florence, 1837。Cleveland Museum of Art, 1961.39。公有领域，页面写着可以复制、修改和分发。clevelandart.org/art/1961.39。窗口很宽时，右边用同一幅画左侧的屋顶镜像接上 |
| 第 01 篇 | `venice` `venice-s` `share-01` | AI 生成，文件里带 OpenAI 的生成记录 |
| 第 02 篇 | `town` `town-below` `share-02` | AI 生成，我自己确认的 |
| 第 03 篇 | `club` `share-03` | George Bellows, Both Members of This Club, 1909。National Gallery of Art, Washington, 1944.13.1。公有领域。nga.gov/artworks/30667-both-members-club |
| 第 04 篇 | `races-ink` `races-light` `share-04` | Edgar Degas, The Races, 1871–1872。National Gallery of Art, Washington, 1942.9.18。美术馆开放数据里标着 openaccess。nga.gov/artworks/1157-races |
| 第 04 篇小世界 | `worlds/04.html` | 场景照同一幅 Degas, The Races。只照构图重新画，没有用原图 |
| 第 05 篇 | `candle-dim` `candle-lit` `share-05` | Georges de La Tour, The Repentant Magdalen, c. 1635–1640。National Gallery of Art, Washington, 1974.52.1。美术馆开放数据里标着 openaccess。nga.gov/artworks/54386-repentant-magdalen |
| 第 05 篇小世界 | `worlds/05.html` | 场景照 François Boucher, The Dovecote, 1758。Saint Louis Art Museum, 75:1937。公有领域。slam.org/collection/objects/33979。只照构图重新画，没有用原图 |
| 第 06 篇 | `skater` `share-06` | Gilbert Stuart, The Skater, 1782。National Gallery of Art, Washington, 1950.18.1。美术馆开放数据里标着 openaccess。nga.gov/artworks/39729-skater-portrait-william-grant。外套的雾紫刻在图里，换颜色要重跑 `_build/scripts/skater.py` |
| 第 06 篇小世界 | `worlds/06.html` | 场景照 Hendrick Avercamp, A Scene on the Ice, c. 1625。National Gallery of Art, Washington, 1967.3.1。开放使用。nga.gov/artworks/50721-scene-ice |
| 研究方法 | `balance` | Johannes Vermeer, Woman Holding a Balance, c. 1664。National Gallery of Art, Washington, 1942.9.97。公有领域。nga.gov/artworks/1236-woman-holding-balance |
| 纸纹、图标 | `grain` `mark.svg` | 自己画的 |

船的三张分别是：天上的墨色版，水下的浅色版，帆的形状（颜色由 `home.js` 按研究染上）。`bare` 是没挂帆的船，给 In progress 用；`galleon` 是完整的船，给 Passed 用。

第 03 篇两位拳手的明暗单独调过，阴影里那位提亮了，重做时要让两个人都看得清。

字体：IM Fell Double Pica 和 Hanken Grotesk，都是 SIL Open Font License，许可文件在 `fonts/`。

## 数字出处
- 第 01 篇：我量化项目里的 dual class 报告，加九家公司的粗扫。
- 第 02 篇：我写的短线随机性论文。13 行里有 5 行是从图上读的，约 0.1 的误差。合约价格是假设的，页面上写了。
- 第 03 篇：我量化项目里的 pairs 报告。
- 第 04 篇：我量化项目里的 longshot 报告和它的结果文件。画面上的百分比是测试期每种结果只算第一次出现、每样买一份，收回的钱除以付出的钱，不扣手续费。约四成那句是半个买卖价差除以差距，是估算。
- 第 05 篇：我量化项目里的 `research/candle`（规则、程序）和 `data/research/candle/results.json`。图里的数由脚本从结果文件写进来。
- 第 06 篇：我量化项目里的 `docs/earnings_drift_retest.md`、`data/research/pead/main.json` 和 `trades.pkl`。
