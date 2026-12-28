/* Study 04. Everything its page shows. Percentages and counts only: no share prices, account sizes or broker names. */
(AURA.data=AURA.data||{})["04"]={
  answer:"The finding in one or two plain sentences, with its limit.",
  facts:[["Prices","What they are, and where from"],["Tuned on","2017 to 2020"],["Tested on","2021 to 2026, once"],["Updated","1 January 2027"]],
  sections:[
    /* the picture. Write alt as what a person sees in it */
    {type:"print",title:"",src:"img/study-04.webp",alt:"What the picture shows"},
    {type:"text",title:"The idea",body:["First paragraph.","Second paragraph."]},
    {type:"bars",title:"Against the pass mark",body:["When the rule and the mark were written down."],from:-6,to:6,
      rows:[{title:"The rule",text:"How many trades.",value:1.2,mark:2}],note:"Return a year after costs. The coloured line is the pass mark."},
    {type:"marks",title:"The five marks",body:["Say which ones it met."],rows:[
      ["Above zero after costs","","Yes"],["7 in 10 make money","","No"],["1.5 times the costs","","Not tested"],["30 trades","","Yes"],["t of 2","","No"]]},
    {type:"list",title:"What could be wrong",items:["One thing.","Another thing."]}
  ]
};
