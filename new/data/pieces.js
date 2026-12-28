window.STATUS_AS_OF = "Dec 21, 2026";
window.PIECES = [
 {
  "id": "fiscal",
  "label": "Fiscal",
  "status": "notset",
  "subs": [
   {
    "id": "debt",
    "label": "debt",
    "status": "unclear"
   },
   {
    "id": "interest-cost",
    "label": "interest cost",
    "status": "tightening"
   },
   {
    "id": "budget",
    "label": "budget",
    "status": "unclear"
   },
   {
    "id": "defense",
    "label": "defense",
    "status": "tightening"
   },
   {
    "id": "taxes",
    "label": "taxes",
    "status": "easing"
   },
   {
    "id": "food-tax-cut",
    "label": "food tax cut",
    "status": "tightening"
   },
   {
    "id": "pensions",
    "label": "pensions",
    "status": "unclear"
   },
   {
    "id": "social-security",
    "label": "social security",
    "status": "tightening"
   },
   {
    "id": "local-finances",
    "label": "local finances",
    "status": "easing"
   }
  ]
 },
 {
  "id": "monetary",
  "label": "Monetary",
  "status": "notset",
  "subs": [
   {
    "id": "boj-rate",
    "label": "BOJ rate",
    "status": "tightening"
   },
   {
    "id": "boj-bond-holdings",
    "label": "BOJ bond holdings",
    "status": "tightening"
   },
   {
    "id": "boj-etfs",
    "label": "BOJ ETFs",
    "status": "unclear"
   }
  ]
 },
 {
  "id": "jgb",
  "label": "JGB / financial",
  "status": "notset",
  "subs": [
   {
    "id": "bond-yields",
    "label": "bond yields",
    "status": "tightening"
   },
   {
    "id": "foreign-buyers",
    "label": "foreign buyers",
    "status": "unclear"
   },
   {
    "id": "auctions",
    "label": "auctions",
    "status": "unclear"
   }
  ]
 },
 {
  "id": "fx",
  "label": "Foreign exchange",
  "status": "notset",
  "subs": [
   {
    "id": "yen-level",
    "label": "yen level",
    "status": "tightening"
   },
   {
    "id": "intervention",
    "label": "intervention",
    "status": "tightening"
   },
   {
    "id": "reserves",
    "label": "reserves",
    "status": "tightening"
   },
   {
    "id": "us-pressure",
    "label": "US pressure",
    "status": "unclear"
   }
  ]
 },
 {
  "id": "household",
  "label": "Household",
  "status": "notset",
  "subs": [
   {
    "id": "food-prices",
    "label": "food prices",
    "status": "unclear"
   },
   {
    "id": "real-wages",
    "label": "real wages",
    "status": "easing"
   },
   {
    "id": "rent",
    "label": "rent",
    "status": "tightening"
   },
   {
    "id": "mortgages",
    "label": "mortgages",
    "status": "tightening"
   },
   {
    "id": "fuel-subsidies",
    "label": "fuel subsidies",
    "status": "tightening"
   },
   {
    "id": "power-subsidies",
    "label": "power subsidies",
    "status": "tightening"
   }
  ]
 },
 {
  "id": "corporate",
  "label": "Corporate / SME",
  "status": "notset",
  "subs": [
   {
    "id": "bankruptcies",
    "label": "bankruptcies",
    "status": "tightening"
   },
   {
    "id": "zombie-firms",
    "label": "zombie firms",
    "status": "unclear"
   },
   {
    "id": "labor-shortage",
    "label": "labor shortage",
    "status": "tightening"
   },
   {
    "id": "production-overseas",
    "label": "production overseas",
    "status": "unclear"
   },
   {
    "id": "tariffs",
    "label": "tariffs",
    "status": "unclear"
   },
   {
    "id": "productivity",
    "label": "productivity",
    "status": "unclear"
   }
  ]
 },
 {
  "id": "demographic",
  "label": "Population",
  "status": "notset",
  "subs": [
   {
    "id": "births",
    "label": "births",
    "status": "unclear"
   },
   {
    "id": "marriage",
    "label": "marriage",
    "status": "unclear"
   },
   {
    "id": "aging",
    "label": "aging",
    "status": "tightening"
   },
   {
    "id": "deaths",
    "label": "deaths",
    "status": "easing"
   },
   {
    "id": "foreign-workers",
    "label": "foreign workers",
    "status": "easing"
   },
   {
    "id": "immigration",
    "label": "immigration",
    "status": "easing"
   }
  ],
  "line": "The pressure is easing this year, but within a long decline."
 },
 {
  "id": "supply",
  "label": "Food and energy",
  "status": "notset",
  "subs": [
   {
    "id": "food-self-sufficiency",
    "label": "food self-sufficiency",
    "status": "unclear",
    "key": "demographic/food-self-sufficiency"
   },
   {
    "id": "energy-self-sufficiency",
    "label": "energy self-sufficiency",
    "status": "easing",
    "key": "demographic/energy-self-sufficiency"
   }
  ]
 },
 {
  "id": "political",
  "label": "Political",
  "status": "notset",
  "subs": [
   {
    "id": "approval",
    "label": "approval",
    "status": "unclear"
   },
   {
    "id": "2028-election",
    "label": "2028 election",
    "status": "tightening"
   },
   {
    "id": "split-diet",
    "label": "split Diet",
    "status": "unclear"
   },
   {
    "id": "anti-foreigner-mood",
    "label": "anti-foreigner mood",
    "status": "tightening"
   }
  ]
 },
 {
  "id": "infrastructure",
  "label": "Old infrastructure",
  "status": "notset",
  "subs": [
   {
    "id": "age",
    "label": "age",
    "status": "unclear"
   },
   {
    "id": "money",
    "label": "money",
    "status": "unclear"
   },
   {
    "id": "builders",
    "label": "builders",
    "status": "tightening"
   }
  ]
 }
];
