PAGES["monetary/boj-rate"] = {
  draft: true,
  sources: ["M93", "M85", "M32", "M57", "M56", "M86", "M89", "M67", "M63", "H74", "M88", "P31", "H28", "M78", "H69"],
  status_note: "The BOJ raised its policy rate three times this year, from 0.75% to 1.5% on December 18, the highest since 1995 (M93, M85).",

  trend: `
    <p><b>Up, one small step at a time.</b> The Bank of Japan's policy rate went from 0.25% in
    July 2024 to 1.5% in December 2026, the highest since 1995. Most forecasters expect one or two
    more steps, then a stop somewhere around 1.75% to 2%.</p>`,

  data: `
    <img src="charts/monetary/boj-rate-c1.svg" alt="BOJ policy rate at each month-end, February 2016 to December 2026: minus 0.1% for eight years, then seven steps up to 1.5%">
    <p class="cap">BOJ policy rate in force at the end of each month, February 2016 to December 2026.
    Until March 2024 it is the rate on one slice of the money banks keep at the BOJ; since then it is
    the BOJ's target for the overnight rate between banks, so the line has a break there. March 2024
    was a range, 0 to 0.1%, drawn at 0.05%. BOJ policy statements (M93). Forecasts are not on the chart.</p>
    <p><b>In plain terms:</b> at this year's reviews, a typical floating-rate mortgage payment at regional banks rose about
    ¥5,000 a month. (H28)</p>
    <p><b>Below zero first:</b> the rate sat at −0.1% from February 2016 until March 2024, when the BOJ
    left negative rates. (M93)</p>
    <p><b>The steps:</b> six hikes since July 2024 (the chart's seventh step is the move out of negative rates in March 2024) took it to 1.5% in two and a half years, three of them in 2026.
    The last came on December 18. (M32, M85)</p>
    <p><b>Not everyone agrees:</b> the December vote was 7–2. (M85)</p>
    <p><b>Where it may stop (forecasts):</b> forecasters split about evenly between 1.75% and 2% or higher. (M56, M86)</p>
    <p class="cap">The BOJ says conditions are still "quite accommodative" (loose),
    while Governor Ueda said, with many hedges, that the effect may be "beginning to show". (M85)</p>`,

  affects: ["household/mortgages", "fiscal/interest-cost", "jgb/bond-yields", "fx/yen-level",
            "corporate/zombie-firms", "corporate/bankruptcies"],

  commentary: `
    <h4>What the policy rate does</h4>
    <p>The policy rate is the interest rate banks charge each other to borrow overnight, and the BOJ
    steers it. Floating-rate mortgages and many company loans are priced off it, so when it moves,
    monthly payments follow. For a household with a floating-rate mortgage whose payment came up for
    review this year, the typical payment rose about ¥5,000 a month. (H28) At 1.5%, the rate is the
    highest since 1995. (M85)</p>

    <h4>Why the steps sped up</h4>
    <p>In 2024 and 2025 the BOJ moved about twice a year; 2026 brought three hikes, the first such
    year in 37 years. (M63, M56)</p>
    <p>The main push is prices, and the weak yen behind them. A weaker yen makes imports cost more; in
    November Ueda said "we can't let our guard down" on prices. (M63) Core inflation, which leaves out
    fresh food, rose to 2.6% in November. "Core-core", which also leaves out energy, stayed at 2.2%, so
    the jump came mostly from electricity bills after government subsidies ended. (H74) A rate hike
    can do little about that kind of price rise directly.</p>

    <h4>Still low next to everyone else</h4>
    <p>Among ten major central banks, Japan's rate is ninth; only Switzerland is lower. The US sits at
    about 4%. (M88) The gap with the US has narrowed over two years, yet the yen is weaker. (M88)</p>

    <h4>Two votes against</h4>
    <p>Board members Asada and Sato voted no in December, both pointing to the "cumulative effects" of
    the hikes so far. (M85) The board also changes soon: the two members keenest on hikes leave in July
    2027. If two more cautious members replace them, a 7–2 vote could become 5–4: still a majority, but
    a thinner one. (P31)</p>

    <h4>"Still loose", but "beginning to show"</h4>
    <p>Ueda said both at once, and both can be true: each hike now reaches more borrowers, faster. (M85)
    At regional banks, the share of company loans tied to market rates rose from about a quarter around
    2021 to about a third. (M89) For mortgages, banks passed on each of the earlier hikes, and at this
    year's reviews the typical floating-rate payment rose about ¥5,000 a month. (H28)</p>
    <p>The other side is strong too. Japanese firms are far sturdier than in 1990: equity, the part of a
    firm funded by its owners rather than loans, went from about 19% to about 42% of their funding, and
    the average borrowing rate is near 1.45%, against about 7% back then. (H69) Over 40% of regional-bank
    company loans are still at fixed rates. (M89) Few mortgages are behind on payments, about 0.1%. (H28)</p>

    <h4>The BOJ's own bill</h4>
    <p>Each hike also costs the BOJ, because it pays interest on the money banks keep with it. In the
    year to March 2026 that bill was already larger than what its bonds earned, for the first time over
    a full year. (M67) Each step widens the gap, which usually means less paid into the national budget later.</p>

    <h4>Where it pushes next</h4>
    <p><b>Mortgages and company loans</b> (measured: payments are already rising, but slowly). (H28, M89)
    <b>Push-back from the government</b> (a reading): a former board member, Adachi, says the pain may hit
    households first through mortgages and could bring political resistance. (M57) A former BOJ official,
    Sasaki, expects the stop at 2%, because above that the government's rising debt costs would put it
    "in opposition"; he is the only one in that survey to give this reason. (M86)</p>

    <h4>What to watch</h4>
    <p>The BOJ meets on January 21–22 and March 17–18. (M85) It ties further hikes to the word
    "accommodative", so dropping that word would likely signal a stop. (M78) The 2027 spring wage talks,
    forecast near 5%, are another sign to follow. (M56) So is whether a third board member joins the two
    who said no.</p>`
};
