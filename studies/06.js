/* Study 06. Everything its page shows. Percentages and counts only: no share prices, holdings or broker names. */
(AURA.data=AURA.data||{})["06"]={
  answer:"No. It had worked on the 50 big companies I tried first. On 550 others the next four weeks added 0.06% a trade, and the costs were over four times that.",
  world:{src:"worlds/06.html",title:"A frozen river with a village on each side. Pull to the right to give 100 skaters a push: 51 glide on and 49 slide back.",
    after:{by:"Hendrick Avercamp",title:"A Scene on the Ice",year:"c. 1625",where:"National Gallery of Art, Washington",url:"https://www.nga.gov/artworks/50721-scene-ice"}},
  facts:[["Prices","Daily, 550 stocks from the S&P 500"],["Tuned on","Nothing, the old rule was kept"],["Tested on","2016 to November 2026, once"],["Updated","30 December 2026"]],
  sections:[
    /* [button, average per trade in %, what it is]. The distance is to scale */
    {type:"glide",title:"",start:0,from:-0.36,to:0.76,ticks:[-0.2,0,0.2,0.4,0.6],data:[
      ["First 50",0.59,"is how far the first 50 stocks kept going, on average, before costs"],
      ["After costs",0.33,"was left of that after costs"],
      ["550 new ones",0.06,"is how far 550 stocks I hadn't tried kept going, before costs"],
      ["After costs",-0.2,"is what those 550 made after costs"]],
      text:"Results give the price a push. The question is how far it glides over the next 20 trading days. The skater stands where the average trade ended, to scale."},
    {type:"text",title:"The idea",body:[
      "When a company reports its results, the price can jump in a day. Many studies found that it then drifts on the same way for weeks, as if the news took time to sink in.",
      "So the rule buys a stock that beat the market by 3% on the day of its results, and sells short one that fell behind by 3%. Each trade has the same amount of the S&P 500 on the other side, and ends after 20 trading days."]},
    {type:"text",title:"Why I tested it again",body:[
      "I had tried it on about 50 companies and it made money in ten years out of eleven. But those 50 were today's giants, picked with hindsight, and the rule was the best of eleven I had tried.",
      "This time I took 550 companies that were in the index back then, including ones that dropped out later. I changed nothing in the rule, wrote down the pass marks first, and ran it once. It made 8,531 trades."]},
    {type:"strips",title:"Nothing left of it",body:[
      "After costs the average trade lost 0.20%. The range around that goes from a loss of 0.39% to a loss of 0.01%, so it isn't a matter of too little data."],
      from:-0.75,to:0.35,ticks:[-0.6,-0.4,-0.2,0,0.2],unit:"%",digits:2,rows:[
      {title:"Year by year",text:"2016 to 2026. 2 of 11 made money.",what:"years",values:[-0.19,0.05,-0.63,0.12,-0.35,-0.42,-0.08,-0.03,-0.21,-0.31,-0.15]},
      {title:"Other ways to trade it",text:"Only buying, only shorting, 5 or 60 days, a push of 5% or 10%. 2 of 6 made money, and neither can be told from luck.",what:"ways",values:[0.11,-0.43,-0.29,-0.46,-0.3,0.09]}],
      note:"Each mark is the average trade after costs. The number is the middle one."},
    {type:"marks",title:"One of its own five marks",body:[
      "This study set its own marks before the test, stricter than the ones on the method page. Of those it also meets only one, the 30 trades."],rows:[
      ["0.20% a trade after costs","It lost 0.20%.","No"],
      ["t of 2 on monthly returns","\u22123.1.","No"],
      ["Both halves above zero","It lost 0.24% in 2016 to 2021 and 0.16% in 2022 to 2026.","No"],
      ["Better than ordinary days","0.06% better, with a t of 0.5. It needed 2.","No"],
      ["1,000 trades","8,531.","Yes"]]},
    {type:"text",title:"What about the first 50?",body:[
      "The same program gives the old result again on those 50 stocks, so the difference isn't a mistake in the code. It could be luck, it could be the choice of the best of eleven rules, or it could be something that only happens to the very largest companies. This test can't tell which.",
      "It's the reason to try an idea on stocks it has never seen."]},
    {type:"text",title:"On a small account it's worse",body:[
      "Take $10,000 split into five positions. The smallest fees then weigh more, a trade costs about 0.47%, and the rule loses 6.8% a year. In my first write-up I had put the cost for an account like that at 0.18%, which was too low."]},
    {type:"list",title:"What could be wrong",items:[
      "Of the 242 companies that left the index after 2016, only 130 had dates for their results. The ones I could test did no better, but the rest are missing.",
      "The dates come from a public source and a few may be off by a day. On average the price moved about twice as much on those days as on others, so most are right.",
      "Costs are taken as 0.18% a trade plus 1% a year for borrowing the shorted stock.",
      "The stocks are new but the years are not: the first 50 were tested on the same period.",
      "Only large US companies were tested. The drift may be stronger in small ones, where trading also costs more."]}
  ]
};
