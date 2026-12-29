window.STORY = {
  oneMinute: [
    "Japan is facing many pressures at once, not one problem, and they feed each other.",
    "A weak yen makes food and energy dearer, and in 2026 an oil shock added to it. The government cushions that with subsidies and tax cuts, paid for with borrowing, one-off money and the extra tax that higher prices bring in, just as interest rates rise.",
    "Pay has not kept up with prices for years, though it has gained a little in 2026. Fewer young people marry or have children, so there are fewer workers to carry the costs of an older country.",
    "Each fix buys time but leaves less room for the next one. Nothing collapses, but the squeeze slowly gets tighter and harder to turn around.",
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
        ["fiscal/debt", "some of them paid for by more borrowing", "reading"]
      ]
    },
    {
      title: "The rate chain",
      steps: [
        ["monetary/boj-rate", "The BOJ raises rates", null],
        ["household/mortgages", "home loans and small-firm loans cost more", "measured"],
        ["corporate/zombie-firms", "testing firms that only survived on cheap money", "reading"]
      ]
    },
    {
      title: "The interest chain",
      steps: [
        ["monetary/boj-rate", "The same rate rises", null],
        ["jgb/bond-yields", "push up what the government pays to borrow", "measured"],
        ["fiscal/interest-cost", "so its interest bill grows, slowly, as old bonds are replaced", "measured"]
      ]
    },
    {
      title: "The people chain",
      steps: [
        ["household/real-wages", "Pay buys less than it did", null],
        ["demographic/marriage", "which may mean fewer young people marry", "reading"],
        ["demographic/births", "fewer children are born", "measured"],
        ["corporate/labor-shortage", "twenty years on there are fewer young workers, and firms already struggle to hire", "reading"],
        ["fiscal/pensions", "and fewer people paying for pensions and care", "reading"]
      ]
    },
    {
      title: "The politics chain",
      steps: [
        ["political/approval", "Voters feel the squeeze", null],
        ["political/split-diet", "and the coalition, short of a majority in the upper house, needs other votes", "reading"],
        ["fiscal/food-tax-cut", "so relief comes first and the bill comes later", "reading"],
        ["fiscal/budget", "and hard choices are put off", "reading"]
      ]
    }
  ],
  pushesBack: [
    ["fiscal/debt", "The debt has shrunk next to the economy: 188.4% of GDP, down from 202.8%"],
    ["fiscal/debt", "Japan owns about ¥514T more abroad than it owes abroad, though most of that is private money"],
    ["fiscal/debt", "Households hold ¥2,522T in savings and other financial assets, their own money rather than the state's"],
    ["fiscal/debt", "Jobs are plentiful: unemployment is 2.4–2.5%"],
    ["fiscal/debt", "Firms are sturdier: equity is 41.8% of assets, up from about 19% in 1990"],
    ["fiscal/taxes", "Inflation raises tax revenue and shrinks the debt relative to the economy, for now"],
    ["fiscal/interest-cost", "The debt is mostly owned at home, and old bonds roll over slowly, so higher rates arrive slowly"],
    ["demographic/energy-self-sufficiency", "Energy self-sufficiency has more than doubled since FY2014"]
  ]
};
