/* Study 03. Everything its page shows. Percentages and counts only, no share prices. */
(AURA.data=AURA.data||{})["03"]={
  answer:"No. A company that falls behind its near twin doesn't tend to catch up. The trade lost money in every one of the six test years.",
  world:{src:"worlds/03.html",title:"An old canal town. Draw your hand across it and 22 of its 214 windows light up."},
  facts:[["Prices","Daily, stocks in the S&P 500 at the time"],["Tuned on","2017 to 2020"],["Tested on","2021 to 2026, once"],["Updated","28 December 2026"]],
  sections:[
    {type:"clinch",title:"",back:22,of:214,
      say:["is what the rule counts on: two prices drift apart, then close again","trades came back together within 20 trading days"],
      text:"Each strip is one trade. The plum ones came back together in time. They're set side by side so you can see how few there are. How far the others slip is only for show."},
    {type:"text",title:"The idea",body:[
      "Study 01 traded two share classes of one company. The gap there does swing back, but it's too small to pay for the trading. So I went one step further out, to two companies that do nearly the same thing: Visa and Mastercard, two power companies, two apartment landlords.",
      "Every six months I took the stocks then in the S&P 500 and picked the 20 pairs whose prices had moved most alike over the past year, both in the same narrow industry. When one fell well behind the other, the rule bought it at the next morning's open, sold the other short, and waited up to 20 trading days for them to meet."]},
    {type:"bars",title:"Two ways to trade it",body:[
      "The rule and its pass marks were written down before the test. Each way also needed a t-value of 2, which would make luck unlikely. They came out at −2.5 and −2.1."],
      from:-9.6,to:3.2,rows:[
      {title:"Buy the one behind, short the one ahead",text:"214 trades. The best year lost 2.6% and the worst lost 14.4%.",value:-7.9,mark:2},
      {title:"Only buy the one behind",text:"216 trades, measured against holding half of each.",value:-4.7,mark:0.5}],
      note:"Return a year on $10,000 after costs, 2021 to 2026. The plum line is the pass mark."},
    {type:"text",title:"Why it doesn't work",body:[
      "Nothing makes two companies' prices meet. Of the 214 trades, 22 closed their gap, 189 ran out of days and 3 ended early. After the trade opened, the one behind slipped another 0.21% on average and the one ahead rose 0.07%.",
      "With no limit on how many pairs to hold at once, the rule fired 328 times. The average trade made 0.07% before costs, and the costs were more than 0.4%. Doing the opposite lost money too, so there's nothing here to turn around."]},
    {type:"text",title:"Some fall behind for a reason",body:[
      "The worst trade bought the parent of Southern California Edison, a power company, on 26 December 2024. The Los Angeles wildfires started less than two weeks later.",
      "The second worst bought Willis Towers Watson against Aon in July 2021. Their prices had moved alike because the two had agreed to merge. A week after the trade opened, the deal was called off."]},
    {type:"strips",title:"Other settings don't save it",body:[
      "I tried six versions of the rule, with different triggers and a longest wait of 20 or 60 days. The one version that made money while I was tuning is the one I tested, and it did worst. The three that would have made money later had all lost before."],
      from:-9.4,to:4.4,ticks:[-8,-6,-4,-2,0,2,4],unit:"%",rows:[
      {title:"2017 to 2020, for tuning",text:"1 of 6 made money.",values:[2.5,-3.5,-1.6,-3.4,-4.5,-4.6]},
      {title:"2021 to 2026, looking back",text:"3 of 6 made money, and none of them in both periods.",values:[-7.9,-4.8,-4.7,2.2,1.4,2.0]}],
      note:"Each mark is one version's return a year after costs. The number is the middle of the six."},
    {type:"text",title:"What 01 and 03 say together",body:[
      "Two share classes of one company swing back to each other, but the swing is too small to pay for. Two companies in one industry drift far enough apart to pay, but nothing brings them back.",
      "So before the next idea about a gap, the first question is what forces it to close."]},
    {type:"list",title:"What could be wrong",items:[
      "The costs are estimates: 0.05% on each order for a worse price, plus broker fees and 1% a year to borrow the shorted stock. I didn't check them against real quotes.",
      "The rule held at most three pairs at a time, so a few trades can move the yearly result a lot. With room for more pairs the loss was smaller, but it was still a loss.",
      "Only large US companies and one kind of signal were tried. Smaller companies might behave differently.",
      "Industries came from old versions of a public list, which can hold mistakes."]}
  ]
};
