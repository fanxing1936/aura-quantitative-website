/* Study 02. Everything its page shows. Shares and percentages only, no index levels.
   In "ranges", eight of the thirteen rows come from the paper's table and five were read off its chart to about 0.1. */
(AURA.data=AURA.data||{})["02"]={
  answer:"Almost a coin flip. Very short moves turn back a little more often than they carry on, but only 3 of 13 ways to bet on that clearly beat the fees, and that is at contract prices I had to assume.",
  world:{src:"worlds/02.html",title:"A river village. Push the river down and the wall shows a waterline at 52.9%, just above half."},
  facts:[["Prices","S&P 500 by the minute, 1,919 days"],["Tuned on","2010 to 2015"],["Tested on","2016 to 2018"],["Updated","28 December 2026"]],
  sections:[
    {type:"tide",title:"",start:3,
      text:"The usual waterline is a coin flip, where half of all moves turn back. The shorter the move, the more of them turn back, and the higher the water climbs. The gauge starts at 50%, so small steps look big.",
      data:[[60,50.05],[30,50.7],[15,51.4],[5,51.9],[1,52.9]]},
    {type:"text",title:"The question",body:[
      "Prediction markets sell contracts on whether a share or an index will be up or down a few minutes from now. A right answer pays $1. If those moves are a coin flip, no clever way of choosing which bets to take can make money. So the first thing to settle is whether they are.",
      "They aren't quite. After a one-minute move, the next one turned back 52.9% of the time, though part of that is probably just the quotes bouncing. After five minutes it was 51.9%. After an hour it was 50.05%, and I can't tell that from a coin.",
      "It is a thin lean. A 50-cent contract costs 51 cents after the fee, so you have to be right more than 51% of the time just to get your money back."]},
    {type:"ranges",title:"Thirteen ways to bet on it",body:[
      "I tried two rules. Read the path uses the last few moves to judge the odds better than the market does. Back the comeback buys the side that is far behind, because comebacks happen more often than a simple model says.",
      "After the fee and a 1-cent spread, 8 of the 13 came out ahead on average. Only 3 stayed ahead across their whole range, and all 3 are in 5-minute windows."],
      from:-42,to:26,ticks:[-40,-20,0,20],unit:"%",groups:[
      {title:"5-minute windows",rows:[["Read the path, at the start",12142,2.0,0.3,3.6],["Read the path, 2 minutes in",2169,4.8,0.9,8.9],["Back the comeback, 2 minutes in",12395,4.5,2.3,6.9]]},
      {title:"15-minute windows",rows:[["Read the path, at the start",2185,1.8,-2.0,6.1],["Read the path, 5 minutes in",201,10.6,-2.1,23.9],["Read the path, 10 minutes in",665,-8.7,-16.1,-0.7],["Back the comeback, 5 minutes in",2906,2.9,-1.7,7.8],["Back the comeback, 10 minutes in",4297,0.3,-1.5,2.2]]},
      {title:"60-minute windows",rows:[["Read the path, at the start",115,-23.2,-40.0,-4.7],["Read the path, 20 minutes in",474,-8.6,-17.2,0.2],["Read the path, 40 minutes in",249,-5.7,-18.6,6.4],["Back the comeback, 20 minutes in",739,2.5,-3.0,8.1],["Back the comeback, 40 minutes in",1124,-2.0,-5.5,1.6]]}],
      note:"Profit for every dollar staked, 2016 to 2018. The dot is the average and the line is the 95% range. Ochre stayed above zero, black stayed below, grey could be either."},
    {type:"marks",title:"Why it's marginal",body:["This study came before the five marks, so I held it up to them afterwards. It makes money after costs, but it misses one mark and two were never tested."],rows:[
      ["Above zero after costs","The middle of the 13 made 1.8 cents on the dollar","Yes"],
      ["7 in 10 make money","8 of 13, or 62%","No"],
      ["1.5 times the costs","","Not tested"],
      ["30 trades","115 bets in the smallest group","Yes"],
      ["t of 2","","Not tested"]]},
    {type:"shares",title:"Even a real edge can lose",body:[
      "Say you truly had an edge: right 52% of the time on a contract that costs 51 cents. The stake that grows your money fastest is about 2% of it on each bet. I simulated 20,000 people making 5,000 of those bets.",
      "Stake twice as much as that and you're back to a coin flip. Three times as much, and three in four of them lose money with a winning bet."],
      mid:50,rows:[["Half the best stake",85.8],["The best stake",75.2],["Twice the best stake",49.8],["Three times the best stake",23.6]],
      note:"Share of people with more money than they started with after 5,000 bets. The thin line is a coin flip."},
    {type:"list",title:"What could be wrong",items:[
      "The market's price is assumed. I took it to be a fair price from a simple model, not one that somebody really quoted. If real prices already allow for comebacks, the edge is gone.",
      "The data are index quotes. Real contracts settle on other price feeds, which may not bounce the same way.",
      "It ends in 2018. A pattern this small may have been traded away since.",
      "With 13 combinations, a few would look good by luck.",
      "Nothing here allows for being slow. A five-minute contract leaves you seconds to decide."]}
  ]
};
