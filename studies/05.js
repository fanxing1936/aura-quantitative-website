/* Study 05. Everything its page shows. Percentages and counts only: no share prices, holdings or broker names.
   The numbers in the figures were written by a script from the result file of the test. */
(AURA.data=AURA.data||{})["05"]={
  answer:"Which way, no: the best method called 51.2% of days right, and always saying up did better. How far, yes: a range built to catch 95% of days caught 95.1%.",
  world:{src:"worlds/05.html",title:"An old stone dovecote by a footbridge. Pull to the right and 100 doves fly out: 95 stay between two ribbons and 5 stray outside. 51 go up and 49 go down.",
    after:{by:"François Boucher",title:"The Dovecote",year:"1758",where:"Saint Louis Art Museum",url:"https://www.slam.org/collection/objects/33979/"}},
  facts:[["Prices","Daily, 735 stocks from the S&P 500"],["Tuned on","2016 to 2020"],["Tested on","2021 to 2026"],["Updated","30 December 2026"]],
  sections:[
    /* [button, forecast half width in %, share of closes inside in %, who]. The light reaches as far as the forecast, to scale */
    {type:"candle",title:"",start:0,data:[["Calmest", 2.4, 94.5, "the calmest fifth"],["2nd", 3.0, 95.0, "the second fifth"],["Middle", 3.5, 95.2, "the middle fifth"],["4th", 4.2, 95.5, "the fourth fifth"],["Wildest", 5.6, 95.1, "the wildest fifth"]],
      text:"Every day the rule says how far each stock should move tomorrow. I sorted 759,254 of those forecasts from calm to wild. The candle's light reaches as far as the forecast, to scale."},
    {type:"text",title:"The idea",body:[
      "On a price chart each day is a candle. It shows where the price opened, where it closed and how far it swung in between. I wanted to work out the next one from the last two and the five-day average.",
      "The average can be turned round into a formula for tomorrow's price. But it needs a guess: that the average carries on in a straight line. Then the formula says tomorrow will repeat the move of four days ago, and there's no reason why it should."]},
    {type:"shares",title:"Up or down is a coin flip",body:[
      "I tried the formula and two methods that learn from the same candles. None of them beat someone who says up every single day."],mid:50,rows:[
      ["The formula",49.6],["A straight-line fit",50.7],["Decision trees",51.2],["Always say up",51.7]],
      note:"Days called right, 2021 to 2026, out of 100. The line is at 50."},
    {type:"text",title:"How far is another matter",body:[
      "The same two candles say a lot about the size of the next one, because calm days tend to follow calm days and wild days follow wild ones.",
      "A range that never changes its width caught 99.1% of the calmest fifth and only 85.8% of the wildest. The rule's range caught between 94.5% and 95.5% in every fifth."]},
    {type:"strips",title:"You can't trade it",body:[
      "I tried ten ways. Six bet on the direction. Four use the range: buy when the price falls to the bottom of it, or sell short at the top, and close by the end of the day. Buying and selling costs about 8 cents on every $100."],
      from:-15,to:27,ticks:[-10,0,10,20],unit:"\u00a2",rows:[
      {title:"Before costs",text:"7 of 10 made money.",values:[0.7,-1.1,-0.05,-1.1,3.3,0.7,2.6,1.3,6.5,1.9]},
      {title:"After costs",text:"None of them did.",values:[-7.3,-9.1,-8.0,-9.1,-4.7,-7.3,-5.4,-6.7,-1.5,-6.1]}],
      note:"Each mark is one way to trade it: cents won or lost on every $100, 2021 to 2026. The number is the middle of the ten."},
    {type:"strips",title:"How I nearly fooled myself",body:[
      "My first run said four of the ten made money after costs, and it looked far too good to be luck. I had given every day the same weight.",
      "Some days a handful of these orders fill. On a crash hundreds do, and that's when they lose. In the morning you can't know which day it will be, so you can't spread your money that way. With the same stake on every order, all ten lose. I made this correction after seeing the first result."],
      from:-15,to:27,ticks:[-10,0,10,20],unit:"\u00a2",rows:[
      {title:"Every day counts the same",text:"4 of 10 made money, on paper only.",values:[-7.3,-9.1,-8.0,-9.2,-4.7,-7.4,11.8,8.2,20.3,23.1]}],
      note:"After costs, in cents on every $100."},
    {type:"marks",title:"One of the five marks",body:[
      "This wasn't a blind test. I had seen the rough results before I wrote the rule down."],rows:[
      ["Above zero after costs","The middle way lost 7 cents on every $100.","No"],
      ["7 in 10 make money","None of the ten did.","No"],
      ["1.5 times the costs","The middle way lost 11 cents.","No"],
      ["30 trades","76,560 in the way I'd have picked.","Yes"],
      ["t of 2","\u22121.7.","No"]]},
    {type:"text",title:"What it's good for",body:[
      "Knowing how far tells you how much. A stock that swings twice as far carries the same risk with half the money in it. That won't make a bad idea pay, but it keeps one wild day from doing too much damage."]},
    {type:"list",title:"What could be wrong",items:[
      "The low of a day can be one tiny trade. If the price has to go 0.1% past my order before it counts as filled, all four range orders do worse.",
      "The costs are estimates for a $10,000 order: 0.04% in fees and 0.04% for a worse price. The fee for borrowing a shorted stock isn't in there.",
      "5 days in 100 end outside the range, and some end far outside. The worst order bought at the bottom of the range and lost 41% by the close.",
      "Stocks move together, so 759,254 days are worth far fewer separate ones.",
      "Only prices went in. News, results and trading volume didn't."]}
  ]
};
