window.STORY = {
  oneMinute: [
    "Japan is not facing one problem. It is facing many pressures at once, and they feed each other.",
    "A weak yen makes food and energy dearer. The government cushions that with subsidies and tax cuts, paid for with more borrowing, just as interest rates rise.",
    "Pay has not kept up with prices for years. Fewer young people marry or have children, so there are fewer workers to carry the costs of an older country.",
    "Each fix buys time but leaves less room for the next one. Nothing collapses. The squeeze just gets tighter, slowly, and gets harder to turn around.",
    "Today the data is messy: some months look better, some worse. Each page shows both, and says which way it thinks the path is narrowing."
  ],
  chains: [
    {
      title: "The price chain",
      steps: [
        ["fx/yen-level", "A weak yen", null],
        ["household/food-prices", "makes imported food and energy dearer", "measured"],
        ["household/fuel-subsidies", "so the government pays subsidies", "measured"],
        ["fiscal/budget", "which go into extra budgets", "measured"],
        ["fiscal/debt", "funded by more borrowing", "measured"]
      ]
    },
    {
      title: "The rate chain",
      steps: [
        ["monetary/boj-rate", "The BOJ raises rates", null],
        ["jgb/bond-yields", "government borrowing costs rise", "measured"],
        ["fiscal/interest-cost", "the interest bill grows, slowly as old bonds roll over", "measured"],
        ["household/mortgages", "and home loans and small-firm loans cost more", "measured"],
        ["corporate/zombie-firms", "testing firms that only survived on cheap money", "reading"]
      ]
    },
    {
      title: "The people chain",
      steps: [
        ["household/real-wages", "Pay buys less than it did", null],
        ["demographic/marriage", "which may mean fewer young people marry", "reading"],
        ["demographic/births", "fewer children are born", "measured"],
        ["corporate/labor-shortage", "fewer workers in every industry", "measured"],
        ["fiscal/pensions", "and fewer people paying for pensions and care", "measured"]
      ]
    },
    {
      title: "The politics chain",
      steps: [
        ["political/approval", "Voters feel the squeeze", null],
        ["political/split-diet", "the coalition lacks a majority in the upper house", "measured"],
        ["fiscal/food-tax-cut", "so relief comes first and the bill comes later", "reading"],
        ["fiscal/budget", "and hard choices are put off", "reading"]
      ]
    }
  ],
  pushesBack: [
    ["fiscal/debt", "Japan owns about ¥514T more abroad than it owes abroad"],
    ["fiscal/debt", "Households hold ¥2,522T in savings and other financial assets"],
    ["fiscal/debt", "Jobs are plentiful: unemployment is 2.4–2.5%"],
    ["fiscal/debt", "Firms are sturdier: equity is 41.8% of assets, up from about 19% in 1990"],
    ["fiscal/taxes", "Inflation raises tax revenue and shrinks the debt relative to the economy, for now"],
    ["fiscal/interest-cost", "The debt is mostly owned at home, and old bonds roll over slowly, so higher rates arrive slowly"],
    ["demographic/energy-self-sufficiency", "Energy self-sufficiency has more than doubled since FY2014"]
  ]
};
