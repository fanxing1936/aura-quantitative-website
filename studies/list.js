/* Every study, newest first. The home page and the folio are drawn from this list.
   status: "passed", "marginal", "failed" or "progress".
   plate: how the picture is printed. "torn" is one image pulled apart, "tide" is a town where the water rises to "level",
   "clinch" is one image cut into a strip for every trade, "race" is one image coloured as far across as "back" percent, "candle" is one image lit as far as "reach" percent of its width, "glide" is a skater who came to a stop "at" percent of the way across,
   "print" is a plain picture: put its file in print:"img/...". Leave out page and plate until there is something to show.
   art: the painting the picture starts from. Its credit is printed on the study's page. Only use paintings that a
   museum's own page marks as public domain. Write art:{ai:true} for a picture made with AI, and the page says so.
   ink: the study's one colour, a name from the palette below. Its artwork, charts, links and ship all use it.
   Stamps keep their own colours, so no ink here is red, blue, black or grey. */
window.AURA={inks:{
  /* [prints and sails, small text and links on paper, the same on the blue sea] */
  verdigris:["#1f8a74","#0f6354","#62c9b0"],
  ochre:    ["#cf8c1c","#855400","#efb74a"],
  plum:     ["#87457f","#6f2f68","#cf97c9"],
  olive:    ["#7f8a2a","#565f12","#bfca62"],
  walnut:   ["#8a5a35","#6b4122","#cfa079"],
  heather:  ["#7466a6","#55488a","#bdb2e6"]
},studies:[
  {id:"06",title:"After the push",status:"failed",ink:"heather",updated:"30 December 2026",
   line:"When a company's results send its price up or down, does it keep going the same way?",
   page:"studies/06.html",plate:"glide",at:49.4,
   art:{by:"Gilbert Stuart",title:"The Skater",year:"1782",url:"https://www.nga.gov/artworks/39729-skater-portrait-william-grant"}},
  {id:"05",title:"The next candle",status:"failed",ink:"walnut",updated:"30 December 2026",
   line:"Can the last two candles on a price chart tell you which way the next one goes, or only how far?",
   page:"studies/05.html",plate:"candle",reach:40,
   art:{by:"Georges de La Tour",title:"The Repentant Magdalen",year:"c. 1635\u20131640",url:"https://www.nga.gov/artworks/54386-repentant-magdalen"}},
  {id:"04",title:"The price of a long shot",status:"failed",ink:"olive",updated:"29 December 2026",
   line:"On a prediction market, does an outcome that costs 4 cents come true 4% of the time?",
   page:"studies/04.html",plate:"race",back:73.5,
   art:{by:"Edgar Degas",title:"The Races",year:"1871\u20131872",url:"https://www.nga.gov/artworks/1157-races"}},
  {id:"03",title:"Two companies, one trade",status:"failed",ink:"plum",updated:"28 December 2026",
   line:"When one of two near twins falls behind, does it catch up? I tried it on pairs of companies in the same narrow industry.",
   page:"studies/03.html",plate:"clinch",
   art:{by:"George Bellows",title:"Both Members of This Club",year:"1909",url:"https://www.nga.gov/artworks/30667-both-members-club"}},
  {id:"02",title:"The next five minutes",status:"marginal",ink:"ochre",updated:"28 December 2026",
   line:"Are very short moves in the S&P 500 a coin flip, and can you bet on them if they aren't?",
   page:"studies/02.html",plate:"tide",level:51.9,
   art:{ai:true}},
  {id:"01",title:"One company, two prices",status:"failed",ink:"verdigris",updated:"28 December 2026",
   line:"Alphabet has two kinds of stock with two prices. I tried to trade the gap between them.",
   page:"studies/01.html",plate:"torn",print:"img/venice-s.webp",
   art:{ai:true}}
]};
