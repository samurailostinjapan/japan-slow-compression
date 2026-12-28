PAGES["corporate/bankruptcies"] = {
  draft: true,
  sources: ["H77", "H18", "H11", "H21", "H48", "H69", "H57", "H20", "H38", "M85", "H96"],
  status_note: "Teikoku Databank counted 9,800 failures in January–November 2026, up 4.5% on the same months of 2025, and November alone rose 6.9%, even though the other bureau's count dipped in September and October and failures tied to COVID loans fell 28.9% (H77, H21, H69).",

  trend: `
    <p><b>Back over 10,000 a year, almost all very small firms.</b> In 2025 bankruptcies passed
    10,000 for the first time in 12 years. In 2026 the monthly count has gone up and down, and the
    causes named are mostly wages and prices, not loans.</p>`,

  data: `
    <img src="charts/corporate/bankruptcies-c1.svg" alt="Teikoku Databank yearly bankruptcy count, 2000 to 2025: peak 13,306 in 2009, low 6,015 in 2021, 10,261 in 2025">
    <p class="cap">All bankruptcies with debts of ¥10m or more, legal cases, calendar year 2000–2025.
    Teikoku Databank only, never mixed with the other bureau's count. Total debt in 2025 was ¥1.57
    trillion, near the series low. (H77)</p>
    <p><b>The yearly count:</b> 9,901 in 2024, 10,261 in 2025, the fourth rise in a row from 6,015 in
    2021. Still well below the 2009 peak of 13,306. January–November 2026: 9,800. (H77)</p>
    <p><b>This year:</b> 5,373 failures from April to September 2026, about nine in ten at firms with
    fewer than ten workers (Tokyo Shoko Research count). (H11)</p>
    <p><b>Right now:</b> 934 in October, down 3.2% from a year earlier, the second monthly fall in a row, on Tokyo Shoko Research's
    count. (H21) November turned up again: Teikoku Databank counted 6.9% more than a year earlier. (H77)</p>
    <p class="cap">The yearly level is high, and the autumn dip did not last, but failures tied to COVID loans are falling. (H21, H69)</p>`,

  affects: ["corporate/zombie-firms", "corporate/labor-shortage", "household/real-wages",
            "fiscal/budget", "monetary/boj-rate", "demographic/aging"],

  commentary: `
    <h4>What counts as a bankruptcy</h4>
    <p>A bankruptcy here is a legal failure: the firm goes to court or stops paying its debts, and owes
    at least ¥10m. Two private credit bureaus count them, Teikoku Databank (TDB) and
    Tokyo Shoko Research (TSR). Their rules differ a little, so their totals never match and should not
    be mixed. The yearly figures on this page are TDB's; the monthly ones are TSR's. (H18, H21)</p>

    <h4>Why over 10,000 matters</h4>
    <p>During COVID, cheap support loans kept failures unusually low. Since then the count has climbed
    back. 2025 was the first year over 10,000 since 2013. (H77) That is not a crisis level for a
    country with about 3.4 million small and mid-sized firms (2021 government count), and total debt fell 29.4% in 2025, because the firms
    failing are small. But the count has risen four years in a row. (H77)</p>

    <h4>Who is failing: the very small</h4>
    <p>From April to September 2026, about 90% of the firms that failed had fewer than ten workers. (H11) In October, three in four owed less than ¥100m, and services, restaurants
    included, were the largest group. (H21)</p>
    <p>Small pubs show it most clearly. TSR counted 167 izakaya failures in January–September 2026,
    the most for that period since 1989 and up from 98 before COVID, in 2019. Nine in ten had fewer
    than five staff. (H48) A small pub pays more for food, power and staff, while chains take more of the customers. (H96) Raising prices is hard: one large chain apologised for adding ¥20 to a dish. (H20)</p>

    <h4>Why: wages and prices, not loans, so far</h4>
    <p>Of October's 934 failures, 50 were blamed on a worker shortage, most of them on rising pay, and
    80 on rising prices, with the weak yen raising import costs. A TSR official said firms that raise
    wages "beyond their capabilities" are getting into trouble. The report gave no count for interest. (H21)</p>
    <p>Rates may still play a part. The average rate on all existing bank loans roughly doubled, from
    about 0.8% in March 2024 to about 1.6% in September 2026. (H38) One reading is that interest works
    as the final push: a firm that runs out of cash gets filed under "poor sales", not "interest", so
    the rate effect rarely shows under its own name. This is an interpretation, not a measured count.</p>

    <h4>The other side</h4>
    <p>Japanese firms as a whole are far sturdier than in 1990: equity was about 19% of assets then and
    is about 42% now. (H69) Failures tied to COVID loans fell 28.9% in January–November. (H69) Payouts
    on publicly guaranteed small-firm loans, the cost to the state when one fails, were down 3.3% in
    April–October. (H57) One reading is that the strain sits at the small edge, not across business as a whole.</p>

    <h4>The quiet exits</h4>
    <p>Bankruptcy is only one way a firm ends. In 2024 about 69,000 firms closed on their own, roughly
    seven for every bankruptcy. (H18) Many are aging owners with no one to take over, who pay what they
    owe and lock the door.</p>

    <h4>Where it pushes next</h4>
    <p><b>Zombie firms</b> (measured). About 36,000 firms lose money, carry heavy debt and owe more than
    they own, all at once: about three and a half years of bankruptcies at the 2025 pace. (H18)
    <b>The BOJ</b> (a reading). The BOJ decided on December 18 to raise its rate to 1.5%, from December 21, and Governor Ueda said some
    smaller firms report rising borrowing costs. (M85) Small firms employ most workers, so their strain
    could feed into pay and slow the BOJ. <b>The budget</b> (measured, small so far). Guarantee payouts
    were ¥549bn in fiscal year 2025, April to March. (H57)</p>

    <h4>What to watch</h4>
    <p>The full-year 2026 counts from both bureaus in early January 2027, including whether izakaya
    failures pass 200, as TSR expects is possible. (H48) Then whether failures blamed on cash-flow trouble
    rise in the months after the December rate rise.</p>`
};
