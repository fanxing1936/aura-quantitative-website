/* Study 04. Everything its page shows. Percentages and counts only: no holdings, account sizes or personal trades. */
(AURA.data=AURA.data||{})["04"]={
  answer:"Too high. Outcomes sold for 1 to 8 cents cost 3.98 cents on average and came true 2.9% of the time. Buying them lost money, and betting on the favourites instead didn't make any.",
  world:{src:"worlds/04.html",title:"A meadow outside a smoky town. Pull to the right and 100 long shots run, backed for the price of 4 wreaths. 3 of them win one.",
    after:{by:"Edgar Degas",title:"The Races",year:"1871\u20131872",where:"National Gallery of Art, Washington",url:"https://www.nga.gov/artworks/1157-races"}},
  facts:[["Prices","Real trades on Polymarket"],["Tuned on","January 2024 to June 2025"],["Tested on","July 2025 to October 2026, once"],["Updated","29 December 2026"]],
  sections:[
    /* share of the price won back: one share of every outcome in the band, first time it was seen, test period, before fees */
    {type:"race",title:"",start:0,data:[["1\u20138\u00a2",73.5,"1 to 8 cents"],["8\u201315\u00a2",97.4,"8 to 15 cents"],["15\u201350\u00a2",98.7,"15 to 50 cents"],["50\u201385\u00a2",100,"50 to 85 cents"],["85\u201399\u00a2",99.9,"85 to 99 cents"]],
      text:"Buy one share of every outcome in a price band. The coloured part of the picture is how much of your money comes back, before fees."},
    {type:"text",title:"The idea",body:[
      "On Polymarket you can buy a share in an outcome. It pays a dollar if the thing happens and nothing if it doesn't. So a price of 4 cents says there's a 4% chance.",
      "Racetracks have a well-known quirk: outsiders win less often than their odds say. I wanted to know if a prediction market has it too, and if there's money in it for either side."]},
    {type:"text",title:"How I tested it",body:[
      "I drew 913 short time windows and read about 2 million trades in them from the public blockchain. The price of a trade is what a buyer really paid, so the gap between buying and selling prices is already in it.",
      "Each version of the rule bets on an event once and waits until it's settled. There are 24 of them: four price bands and three waiting times for long shots, and the same for favourites. The rule and its pass marks were written down before I saw any result."]},
    {type:"strips",title:"Neither side pays",body:[
      "I picked the best long shot version and the best favourite version on the early trades. On the later ones the long shots lost 55.8% and the favourites lost 0.1%."],
      from:-62,to:24,ticks:[-60,-40,-20,0,20],unit:"%",rows:[
      {title:"Buy the long shots",text:"1 to 15 cents. 4 of 12 made money.",values:[15.8,2.5,-55.8,-21.3,-27.9,-42.5,-23.9,-17.9,-25.6,2.1,-16.4,1.5]},
      {title:"Buy the favourites",text:"85 to 99 cents. 5 of 12 made money, none more than 1.5%.",values:[0.2,0.3,-0.1,-1.6,-0.1,0.3,-0.4,-0.9,1.5,-0.3,-0.3,0.4]}],
      note:"Each mark is one version's return on every dollar bet, after fees, in the test period. The number is the middle of the twelve."},
    {type:"ranges",title:"Fees aren't the reason",body:[
      "With all 12 versions together, long shots lost about 14 cents on every dollar. Without any fees they still lost 13. The favourites are so close to zero that I can't tell them from it."],
      from:-30,to:6,ticks:[-30,-20,-10,0],unit:"%",groups:[
      {title:"Long shots",rows:[["After fees",8739,-14.3,-24.2,-3.7],["No fees at all",8739,-13.0,-22.9,-2.2],["1.5 times the costs",8739,-18.6,-27.8,-8.8]]},
      {title:"Favourites",rows:[["After fees",12482,-0.2,-0.7,0.3],["No fees at all",12482,-0.1,-0.6,0.4],["1.5 times the costs",12482,-0.4,-0.9,0.1]]}],
      note:"Return on every dollar bet, and the range it would fall in 95 times out of 100. Events count once, however many bets they had."},
    {type:"marks",title:"Four of the five marks missed",body:[
      "Both sides missed the same four. This is the first study held to all five, and the marks themselves are still a first draft."],rows:[
      ["Above zero after costs","The middle long shot version lost 19.6%, the middle favourite 0.1%.","No"],
      ["7 in 10 make money","4 of 12 long shot versions did, and 5 of 12 favourites.","No"],
      ["1.5 times the costs","The middle versions lost 23.6% and 0.4%.","No"],
      ["30 trades","The two versions I picked had 488 and 519.","Yes"],
      ["t of 2","\u22123.3 for the long shots, \u22120.8 for the favourites.","No"]]},
    {type:"text",title:"The buyers paid too much",body:[
      "Between 1 and 8 cents, buyers paid about 1 cent more than the shares turned out to be worth. I estimate that four tenths of that cent is the gap between buying and selling prices. So this doesn't show that people believe in long shots too much. It shows that whoever bought them paid too much.",
      "I drew the line at 8 cents after seeing the results. Above it, price and outcome nearly agree."]},
    {type:"text",title:"Why the favourites don't pay",body:[
      "If long shots cost too much, the other side should be a bargain. My guess is that the edge is too thin: a favourite also has a fee, and a gap between its buying and selling prices.",
      "And one loss is expensive. At 94 to 97 cents it takes about 21 wins to earn it back."]},
    {type:"list",title:"What could be wrong",items:[
      "The long shot version I picked won only 3 of its 488 events. That's too few to say much on its own. The loss shows when all 12 are taken together.",
      "I only see moments when somebody bought. Some of them may have known something, so buying at random could do worse.",
      "About 7 in 10 of these trades were for fewer than 100 shares. A bigger order would have paid more.",
      "In busier markets, where another buy came right after, long shots lost only about 3%, and that could be luck.",
      "I had read papers that found the same quirk before I started, so I expected it.",
      "Events can be linked, like several markets on one election. The real ranges are wider than the ones shown."]}
  ]
};
