PAGES["household/mortgages"] = {
  draft: true,
  sources: ["H78", "M93", "H28", "H35", "H29", "H27", "H30", "M32", "M85", "M86", "P11"],
  status_note: "The big banks' variable home-loan base rate rose three times in the window, from 2.875% to 3.625% by December 2026, with another step coming in February 2027 (H78).",

  trend: `
    <p><b>Home loans are getting dearer step by step, not harder to get.</b> Each Bank of Japan
    rate rise from July 2024 to September 2026 reached variable home-loan rates in full. But most borrowers' monthly
    payments are reset only every five years, so the cost arrives late and in stairs.</p>`,

  data: `
    <img src="charts/household/mortgages-c1.svg" alt="Big banks' variable home-loan base rate flat at 2.475% from 2015 to September 2024, then five steps to 3.625% by December 2026, against the BOJ policy rate rising from minus 0.1% to 1.5%">
    <p class="cap">The base rate is the list price banks start from for a variable-rate home loan.
    MUFG and SMBC posted variable base rate against the BOJ policy rate, 2015 to the end
    of 2026. Borrowers pay the base minus a fixed discount, and payments lag behind the rate. The BOJ
    rate changed definition in March 2024. MUFG, SMBC (H78); BOJ (M93).</p>
    <p><b>Per household:</b> a typical variable-rate borrower whose payment was reset this year now
    pays about ¥5,000 more a month. The BOJ worked this out from regional banks' loans only. (H28)</p>
    <p><b>The rate:</b> the Bank of Japan (BOJ) raised its short-term rate to 1.5% from December 21,
    the highest since 1995. (M85) At the big banks, the variable base rate sat at 2.475% until
    September 2024 and is 3.625% in December 2026. A sixth step is announced for February 2027. (H78)
    Regional banks passed the first three hikes into variable loans point for point. (H28)</p>
    <p><b>Payments:</b> about one in five variable loans gets a payment review each year, so most
    borrowers have not felt the rises yet. (H28)</p>
    <p><b>Who is exposed:</b> 66.9% of new borrowers chose a variable rate, and 45.5% said they are
    uneasy about, or don't understand, how their payments will change. (H29)</p>
    <p class="cap">Not all strain: new home lending still grew 4.2% last fiscal year, and late
    payments are about 0.1%. (H27, H28)</p>`,

  affects: ["monetary/boj-rate", "household/rent", "household/real-wages"],

  commentary: `
    <h4>The rate moves first, the payment later</h4>
    <p>Monthly payments went up by about ¥5,000 for a typical borrower whose payment was reset this year.
    (H28) More steps are coming, and the chart shows why. The purple line is the BOJ's policy rate; the red line is the posted base rate on variable home
    loans at MUFG and SMBC. The base is the banks' short-term prime rate plus one point, and it moved
    two to two and a half months after each BOJ decision. (H78) For almost ten years nothing moved: the
    base stayed at 2.475% even when the BOJ went below zero in 2016. (H78, M93) Since October 2024 it
    has risen 1.15 points in five steps, one for each hike from July 2024 to September 2026. (H78) Borrowers pay the base minus a
    discount fixed for the life of the loan, so each step reaches their rate in full. (H78)</p>

    <h4>Why payments move slowly: two rules</h4>
    <p>Many banks add two rules to variable loans. Under the five-year rule, the monthly payment stays
    the same for five years even when the rate changes; inside the payment, more goes to interest and
    less to paying down the loan. Under the 125% rule, a new payment can be at most a quarter higher
    than the old one. (H35) Not every lender uses them: at PayPay Bank and SBI Shinsei, payments move
    every six months. (H30) Where the rules apply, the rise still comes, but later and in steps.</p>

    <h4>What a step looks like</h4>
    <p>Among the loans reset this year, the BOJ found a typical step of about ¥5,000 a month, and 0.7%
    of loans hit the 125% ceiling. Loan length matters: for a one-point rise on a loan taken out
    in early 2026, the step is roughly ¥12,000–13,000 a month on loans of 35 years or less, and about
    ¥20,000 on loans over 40 years. (H28) Very long loans are now common: 57.5% of lenders offer
    50-year terms. (H27)</p>

    <h4>The other side</h4>
    <p>The BOJ's own reading, from its own data, is that households as a whole gain from higher rates: they hold about
    ¥2,400 trillion in savings and investments against about ¥400 trillion in debt, six to one. The
    pain is concentrated in families in their 30s and 40s with a home loan. (H35) Credit is still
    flowing, and the BOJ still calls conditions loose. (H35) Some borrowers are adjusting: the share
    taking loans of 30 years or less rose from 28.7% to 37.7%. (H27)</p>

    <h4>When the recent hikes arrive</h4>
    <p>The 2026 hikes are only starting to reach borrowers. The posted rate follows each hike within
    about two months (H78), but under the five-year rule most monthly payments stay the same and more
    of each payment goes to interest. At MUFG, the
    September hike reaches monthly-paid loans from the February 2027 payment. (H30) Each five-year
    review catches every rise since the last one. One reading of the timing, not a BOJ forecast, is that
    the biggest steps land between April 2027 and March 2029.</p>

    <h4>Where it pushes next</h4>
    <p><b>The BOJ</b> (measured): Governor Ueda said surveys suggest the impact of the hikes "is
    beginning to show". (M85) <b>Real wages</b> (simple arithmetic): for a family with a loan, a
    payment step comes straight out of what pay can buy. <b>Rent</b> (a reading): dearer loans keep
    some would-be buyers renting, which adds to rent pressure in Tokyo. <b>Rules</b> (measured): the
    Financial Services Agency is watching very long loans closely but has changed no rule. (P11)</p>

    <h4>What to watch</h4>
    <div class="marks">
    <p class="tighter"><b>Tighter if both happen</b><br>1. the big banks' base rate goes up again after February's step (H78)<br>
    2. more than 0.7% of payment resets hit the 125% ceiling (H28)</p>
    <p class="easier"><b>Easier if both happen</b><br>1. the base rate stays where February's step leaves it (H78)<br>
    2. 0.7% of resets or fewer hit the ceiling (H28)</p>
    </div>
    <p class="cap">Our own cut-offs, not official ones. If only one happens, the picture is unclear. The share at the ceiling comes from the BOJ's financial report, out each April and October.</p>
    <p>Also: the share of late payments, in the same report, (H28) and where the BOJ stops: after December, analysts
    most often named 1.75% or 2%. (M86)</p>`
};
