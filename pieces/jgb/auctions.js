PAGES["jgb/auctions"] = {
  draft: true,
  sources: ["M91", "M45", "F24", "M29", "M46", "M05", "M06", "M77", "M82", "F75"],
  status_note: "The 10-year auctions got weaker in 2026, with the average tail widening from 1.1 to 1.9 basis points and three big tails, while the 20- and 30-year auctions got stronger (20-year tail 2.2 to 1.2 basis points, bids per bond 3.34 to 3.92) after they were made smaller (M91, F24).",

  trend: `
    <p><b>Every auction sold; in November the weakest bids slipped.</b> None of the 108 10-, 20- and
    30-year auctions since January 2024 failed. (M91) In November 2026 the lowest winning bids fell
    further below the average at all three, but bigger slips came on single days in 2025 and 2026.
    (M45, M91) Meanwhile the Ministry of Finance (MOF) is selling fewer long bonds and more short ones. (F24)</p>`,

  data: `
    <img src="charts/jgb/auctions-c1.svg" alt="Average gap between the average and lowest winning bid. 30-year bond: 1.6 in 2025, 1.4 in 2026. 20-year bond: 2.2, then 1.2. 10-year bond: 1.1, then 1.9">
    <p class="cap">The government borrows by selling bonds to the highest bidders. When buyers are keen, all the
    winning bids are close together. When they are not, the last ones come in much lower, and the bar is
    taller. In 2025 the 20- and 30-year bonds were the hard ones to sell, so MOF sold less of them, and
    they improved. In 2026 it was the 10-year, mostly on three bad days, in April, August and November.
    The gap is measured in basis points, hundredths of a percentage point of yield; yearly averages are
    our calculation. (M91)</p>
    <p><b>In plain terms:</b> buyers turned up for every one of the 108 long auctions since January 2024.
    What changed in November is how keen the last buyers were. (M91, M45)</p>
    <p><b>Three years of auctions:</b> the worst was the 20-year on May 20, 2025, a tail of 8.7 basis
    points with bids only 2.50 times the amount sold. At the 10-year, the widest was August 4, 2026, at
    6.0. November 2026's 10-year tail was 3.2. (M91)</p>
    <p><b>October to November, in yen:</b> tails were wider at all three long auctions in November,
    widest at the 30-year (0.35 yen on each hundred yen of bonds). The 5-year stayed tight at 0.02 in both months.
    (M45)</p>
    <p><b>Bids per bond sold:</b> 3.76 → 3.21 times at the 10-year. The 20-year fell from 5.84 to 3.64,
    but October's 5.84 was a record, so that drop starts from an unusual high. (M45)</p>
    <p><b>Smaller auctions:</b> each 30-year auction shrank from ¥900 billion to ¥600 billion, each
    20-year from ¥1 trillion to ¥700 billion. With less on offer, more bids per bond can mean a smaller
    sale, not stronger demand. (M91)</p>
    <p><b>Fewer long bonds:</b> planned sales of bonds of 20 years and longer were cut from ¥27.0
    trillion two years ago to ¥17.4 trillion this fiscal year. (F24)</p>
    <p class="cap">A second way to read November: October's 20-year drew a record number of bids, and
    November's auctions came after yields had fallen. Some buyers may simply not have wanted to chase
    lower yields (a reading). (M45, M46)</p>`,

  affects: ["jgb/bond-yields", "jgb/foreign-buyers", "fiscal/debt", "fiscal/interest-cost",
            "fiscal/budget", "monetary/boj-rate"],

  commentary: `
    <h4>What an auction is</h4>
    <p>The state sells new bonds several times a month, and MOF raises most of its borrowing at these
    auctions. Banks, insurers and other buyers each say what price they will pay, and MOF sells from the
    highest price down until the amount is filled. Every long sale since 2024 has found buyers; the
    question is only how keen the last of them are. (M91) Two plain measures show how it went. The "tail"
    is the gap between the average winning price and the lowest one: small means the bids were bunched
    together; wide means the last buyers needed a cheaper price to step in. "Bid-to-cover" is how many
    yen were bid for each yen of bonds sold. Neither is a failure signal on its own. (M45)</p>

    <h4>October: a calm month</h4>
    <p>The 10-year auction on October 6 sold at an average yield of 3.101%, with a tail of just 0.02.
    (M29, M45) The 20-year on October 20 drew bids 5.84 times the amount sold. That was reported as a
    record, so it is an unusual high, not a normal month. (M45)</p>

    <h4>November: three wide tails</h4>
    <p>In November every long auction sold, but the low end of the bids spread out. The 10-year tail
    widened to 0.25, the 30-year to 0.35, the 20-year to 0.29. Only the 5-year stayed tight. (M45)</p>

    <h4>Why: two readings</h4>
    <p>The first is timing. Between early October and early November the 10-year yield fell about 0.4
    of a point. (M46) So November's auctions came after bond prices had risen. Buyers who came in readily near 3% for
    the 10-year, or 4% for the 30-year, were less keen at lower yields. That suggests the debt still
    sells, but buyers want a higher yield for it. (M45)</p>
    <p>The second is demand itself. One way to tell the two apart was the 20-year auction on November
    18: a tight result would have pointed to timing alone. It came in wide. (M45) MOF's own mid-year
    talks with buyers point the same way. Ten-year buying was described as "stopped for now", over how
    high BOJ rates will go and concerns about government finances. Banks are buying shorter bonds, and
    life insurers need fewer very long ones after a rule change. (F24)</p>

    <h4>What pushes the other way</h4>
    <p>Demand is still there. On September 1, in a global bond selloff, a 10-year auction drew strong
    demand. (M05, M06) Foreign investors bought a record net ¥17.3 trillion of long-term bonds in the
    year to December 5. (M82) MOF says supply and demand for very long bonds improved after its cuts.
    (F24) And some investors expect Japanese insurers and banks to return to buying in 2027. (M82)</p>

    <h4>How MOF is responding</h4>
    <p>It is selling fewer long bonds: planned sales of 20 years and longer fell by more than a third in
    two years. (F24) A new 2-year floating-rate bond starts from January 2027 onward. Its interest
    follows the 6-month bill rate and resets every six months. MOF's stated reason is demand from banks.
    (F24)</p>
    <p>Shorter bonds come back to the market sooner, at whatever rate applies then. In the FY2027 plan, bills
    of up to a year and 2-year bonds make up about 45% of regular auction sales. New market debt will run
    6 years and 8 months on average, down from 9 years in FY2019. (F75) The whole stock of bonds changes more
    slowly: it averages 9 years and 1 month, down from a peak of 9 and a half years in FY2024, and is still
    long compared with around 2000. (F75)</p>

    <h4>Where it pushes next</h4>
    <p><b>The interest bill (a rough calculation, small for now).</b> The rates on short and floating
    bonds reset sooner, so each BOJ rate rise reaches the budget faster. As a rough sum, each ¥1 trillion
    of floating bonds adds about ¥10 billion a year of interest for every one-point rise. At likely
    sizes, that is small beside next year's interest bill. (F24)</p>
    <p><b>Bond yields and foreign buyers (a reading).</b> When home buyers of long bonds step back,
    someone else has to fill the gap. Over the last 12 months, foreign investors were by far the largest
    net buyers. (M77) The buyer the government needs most usually has the most say on price.</p>

    <h4>What to watch</h4>
    <p>The bond plan for next fiscal year came out on December 25. After two years of cuts, sales of 20-,
    30- and 40-year bonds stay the same size as in this year's first plan. Sales of 2-year bonds shrink, and
    sales of short bills grow. The size of the floating-rate bond is still open: MOF will settle it after
    talks with the market around June. (F75) Then the next auctions: over three years, wide tails have
    come and gone, so one weak month is not yet a trend. If tails stay wide even when yields rise again,
    that would point to weaker demand, not just timing. (F24, M45, M91)</p>`
};
