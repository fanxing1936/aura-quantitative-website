# 给 Claude Code 的施工说明：AURA 研究站

这个文件夹就是做好的整站，双击 `index.html` 能看，不用服务器，也不用安装任何东西。你要做的是把它换进 aura-quantitative-website 仓库、放上线，以后再往里加研究。一次只做一步，在新分支上做，每步单独提交，合并前给我看。

## 站里有什么
| 页面 | 文件 | 内容 |
|---|---|---|
| 首页 | `index.html` | 一片海，每个想法是一条船，没通过的往下沉。船、说明和海的深浅都从 `studies/list.js` 来 |
| 研究清单 | `folio.html` | 全部研究，也从 `studies/list.js` 来 |
| 研究方法 | `method.html` | 怎么测、五条及格线、印章的意思、二十次猜涨跌的小游戏 |
| 联系 | `contact.html` | 邮箱 |
| 第 01 篇 | `studies/01.html` | One company, two prices，Not passed |
| 第 02 篇 | `studies/02.html` | The next five minutes，Marginal |
| 第 03 篇 | `studies/03.html` | Two companies, one trade，Not passed |

`site.css`、`site.js` 全站共用，`home.js` 只管首页那片海。`studies/01.js` 到 `03.js` 是每篇的文字和数字。`_build/` 是这份说明、加研究用的空白模板和刻版脚本，不属于网站。脚本开头的路径是做图时那台机器的，用之前改成你的；原图要从下面图片表里的博物馆页面重新下载。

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
以第 04 篇为例，改四处，不用动别的代码。
1. `studies/list.js`：在最上面加一项。首页的船、清单和计数会自己更新。
   ```js
   {id:"04",title:"...",status:"failed",ink:"olive",updated:"1 January 2027",
    line:"One sentence about the question.",
    page:"studies/04.html",plate:"print",print:"img/study-04.webp",
    art:{by:"Painter",title:"Painting",year:"1700",url:"https://..."}},
   ```
   还在测的写 `status:"progress"`，去掉 `updated`、`page`、`plate`、`print`、`art`，不写任何数字。
2. 把 `_build/new-study/04.html` 复制到 `studies/`，换掉标题和那句结论。
3. 把 `_build/new-study/04.js` 复制到 `studies/`，填文字和数字。
4. 图放 `img/study-04.webp`，单张 600 KB 以内。分享图放 `img/share-04.jpg`，1200 × 630。

每段的 `type` 决定怎么画：`text` 文字，`list` 清单，`bars` 结果对及格线，`strips` 每组参数一条，`ranges` 平均值和范围，`marks` 五条及格线，`shares` 百分之几，`years` 每年一条，`print` 整幅图。照 01 到 03 的数据文件抄格式。

最好让研究的真实数据推动画面，像前三篇那样，那就在 `site.js` 的 `FIG` 里加一种新画法，并在页面上写明哪些是真实比例、哪些只是示意。

状态怎么定：`passed` 五条全过；`marginal` 扣完成本赚钱，但有一条以上没过或没测；`failed` 扣完成本不赚钱，或没到自己事先定的线。五条及格线是初稿，写在 `method.html`，从第 04 篇起用：
1. 测试期扣完成本，所有参数的中位数为正。
2. 至少七成参数赚钱。
3. 成本加到 1.5 倍仍为正。
4. 至少 30 笔。
5. 按月收益的 t 值至少 2。

排好的顺序：04 足球比赛价格和交易所赔率，05 预测市场买齐所有结果，06 十个月均线切换。没有结果之前不建页。

## 怎么换一篇的颜色
- 改 `studies/list.js` 里那篇的 `ink`。可选 verdigris、ochre、plum、olive、walnut，也可以在同一个文件的 `inks` 里加新的。
- 每个颜色三个值：版画和船帆、纸上的小字和链接、蓝海上的字。小字对纸底的对比度要到 4.5。
- 不要用红、蓝、黑、灰。红色只给 Not passed 和亏损。
- 图表、链接、船帆、第 02 篇的水、第 03 篇的条都会自己跟着变。第 01 篇水面的颜色在图片里，要跑一次 `_build/scripts/ink.py`，脚本开头的路径先改成你的。

## 图片和来源
规矩：每张图从一幅名画出发，只用过了版权期、博物馆自己的页面标着公有领域或 CC0 的画，页面上写画名、画家、年份和馆藏。第 01、02 篇是例外，用的是 AI 生成的图，页面上写着 Picture made with AI。

| 用在哪 | 文件（在 `img/`） | 来源 |
|---|---|---|
| 首页的船和沉船 | `galleon` `wreck` `bare` `boat` `hulk` 各三张 | Hendrick Cornelisz Vroom, A Fleet at Sea, 1614。National Gallery of Art, Washington, 2021.97.1。公有领域。nga.gov/artworks/157388-fleet-sea |
| 首页和联系页的小船 | `harbour` | 同一幅的一角 |
| 首页远处的城 | `city` | Thomas Cole, View of Florence, 1837。Cleveland Museum of Art, 1961.39。公有领域，页面写着可以复制、修改和分发。clevelandart.org/art/1961.39。窗口很宽时，右边用同一幅画左侧的屋顶镜像接上 |
| 第 01 篇 | `venice` `venice-s` `share-01` | AI 生成，文件里带 OpenAI 的生成记录 |
| 第 02 篇 | `town` `town-below` `share-02` | AI 生成，我自己确认的 |
| 第 03 篇 | `club` `share-03` | George Bellows, Both Members of This Club, 1909。National Gallery of Art, Washington, 1944.13.1。公有领域。nga.gov/artworks/30667-both-members-club |
| 研究方法 | `balance` | Johannes Vermeer, Woman Holding a Balance, c. 1664。National Gallery of Art, Washington, 1942.9.97。公有领域。nga.gov/artworks/1236-woman-holding-balance |
| 纸纹、图标 | `grain` `mark.svg` | 自己画的 |

船的三张分别是：天上的墨色版，水下的浅色版，帆的形状（颜色由 `home.js` 按研究染上）。`bare` 是没挂帆的船，给 In progress 用；`galleon` 是完整的船，给 Passed 用。

联系页给维米尔的《写信的女子》留了位置：A Lady Writing, c. 1665，National Gallery of Art, Washington, 1962.10.1，nga.gov/artworks/46437-lady-writing。原图到了以后刻成 `img/lady-writing.webp`，照 `contact.html` 里那段注释换上。

第 03 篇两位拳手的明暗单独调过，阴影里那位提亮了，重做时要让两个人都看得清。

字体：IM Fell Double Pica 和 Hanken Grotesk，都是 SIL Open Font License，许可文件在 `fonts/`。

## 数字出处
- 第 01 篇：我量化项目里的 dual class 报告，加九家公司的粗扫。
- 第 02 篇：我写的短线随机性论文。13 行里有 5 行是从图上读的，约 0.1 的误差。合约价格是假设的，页面上写了。
- 第 03 篇：我量化项目里的 pairs 报告。
