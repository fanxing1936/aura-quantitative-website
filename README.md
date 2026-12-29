# AURA

I test trading ideas on real prices, take off the costs, and publish the answer whether it works or not.

| Study | Question | Result |
| --- | --- | --- |
| [01](studies/01.html) One company, two prices | Can you trade the gap between Alphabet's two share classes? | Not passed |
| [02](studies/02.html) The next five minutes | Are very short moves in the S&P 500 a coin flip, and can you bet on them if they aren't? | Marginal |
| [03](studies/03.html) Two companies, one trade | When one of two near twins falls behind, does it catch up? | Not passed |
| [04](studies/04.html) The price of a long shot | On a prediction market, does an outcome that costs 4 cents come true 4% of the time? | Not passed |
| [05](studies/05.html) The next candle | Can the last two candles on a price chart tell you which way the next one goes, or only how far? | Not passed |
| [06](studies/06.html) After the push | When a company's results send its price up or down, does it keep going the same way? | Not passed |

How a study is done, and the five marks it has to pass, are on the [method page](method.html).

## Open it

Download the repository and open `index.html`. It is plain HTML, CSS and JavaScript: no server, no install, no keys.

## What is where

- `studies/list.js`: every study. The home page and the folio are drawn from it.
- `studies/01.js` to `06.js`: the words and numbers of each study. No share prices, only percentages and counts.
- `worlds/`: the small world on each study's page and the rocky shore on the home page, one file each, drawn in code.
- `site.css`, `site.js`: shared by every page. `home.js` draws the sea on the home page.
- `_build/`: the brief (in Chinese), a blank study to copy, and the scripts behind the prints. Not part of the site.

## Pictures and fonts

Most prints start from paintings in the public domain, credited on the pages that use them. The pictures of studies 01 and 02 were made with AI, and their pages say so. IM Fell Double Pica and Hanken Grotesk are under the SIL Open Font License, see `fonts/`.

This is personal research, not investment advice.

---

## 中文

AURA 是我的个人研究站：用真实价格检验交易想法，扣掉成本，不管行不行都把结果写出来。没通过的和通过的放在一起，一样显眼。

- 双击 `index.html` 就能看，不用服务器，也不用安装。
- 目前有六篇：02 勉强，其余五篇没通过。
- 加一篇新研究的步骤写在 `_build/BRIEF.md`。

个人研究，不构成投资建议。
