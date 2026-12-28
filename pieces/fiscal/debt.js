PAGES["fiscal/debt"] = {
  draft: true,
  sources: ["F74", "F75", "F57", "F21", "F01", "F29", "F37", "F24", "F34", "F54", "M65", "M84", "M80", "M66", "H73", "H69", "F61", "F62", "H81"],
  status_note: "Debt fell from 193.4% to 188.4% of GDP in FY2025 (F61), but the FY2027 draft plans ¥39.51T of new bonds against ¥29.58T in this year's first budget, and part of that rise is spending moved in from extra budgets, with no amount given (F74).",
  status_as_of: "Dec 25, 2026",

  trend: `
    <p><b>More borrowing, a softer yardstick.</b> The state and local governments owe close to twice
    what the whole economy produces in a year, and about a quarter of next year's draft budget is paid with
    new borrowing. (F61, F74) Tax is at a record, yet the FY2027 draft borrows about a third more than this year's
    first budget. (F74) The rule that judges the debt is now a direction with no number attached. (F29)</p>`,

  data: `
    <p><b>In plain terms:</b> of every four yen in the FY2027 draft, about one is borrowed, much the same as in this year's first
    budget. (F74)</p>
    <img src="charts/fiscal/debt-c1.svg" alt="New bonds in initial budgets FY2025-2027">
    <p class="cap">What the government plans to borrow to cover the year. Bridge bonds, a separate kind of borrowing
    for growth and crisis projects, and extra budgets are not counted.
    New government bonds in the first budget of each fiscal year (FY = April to March).
    FY2027 is the cabinet's draft (F57, F74).</p>
    <p><b>New borrowing:</b> ¥28.65T in FY2025, ¥29.58T in FY2026 and ¥39.51T in the FY2027 draft. (F57, F74)</p>
    <p><b>Which comparison?</b> The Finance Ministry sets ¥39.5T against ¥41.3T, a total that includes last
    winter's extra budget: a small fall. Count the bonds kept outside the headline and June's extra budget too,
    and it is ¥46.7T against ¥44.2T: a rise, though which year June's budget belongs to is a choice. (F75)</p>
    <p><b>The yardstick:</b> the FY2027 budget policy names no fiscal number: no target year, no debt
    level, no borrowing cap. The aim is only that debt-to-GDP should fall "steadily". (F29)</p>
    <p><b>Who holds the bonds (end-September 2026):</b> the BOJ a little under half, foreign investors
    about one in thirteen, counting longer bonds only. (M84)</p>
    <img src="charts/fiscal/debt-c2.svg" alt="National and local debt as a share of GDP, FY2002-2040: actual to 188.4% in FY2025, then the Cabinet Office baseline rising to 190.6% by FY2040 and its growth case falling to 170.6%">
    <p class="cap">The size of the debt next to what the whole economy produces in a year. Blue assumes today's
    trends hold (the official baseline); purple assumes faster growth.
    National and local bonds and borrowing, % of GDP. FY2025 and earlier are actual, FY2026 is
    an estimate, later years are the Cabinet Office's July 2026 projection, not a forecast of what will
    happen. The measure leaves out some spending, such as the new bridge bonds (F61).</p>
    <p><b>The debt ratio:</b> 188.4% of GDP in FY2025, down from 202.8% in FY2020–22. In the Cabinet Office's
    growth case it keeps falling; in its baseline it stops falling near 180% around FY2030–31, then
    turns back up. (F61)</p>
    <img src="charts/fiscal/debt-c3.svg" alt="Baseline case, FY2025-2040: average interest rate on the debt rises from 0.9% to 2.5% and passes growth in yen from FY2033">
    <p class="cap">When the rate on the debt is higher than growth, the debt gets heavier next to the economy even
    if the rest of the budget is balanced.
    Baseline case only. The average rate paid on all outstanding debt, not the market bond
    yield. Projection after FY2025 (F61).</p>`,

  affects: ["fiscal/interest-cost", "fiscal/budget", "jgb/bond-yields", "jgb/auctions",
            "jgb/foreign-buyers", "monetary/boj-bond-holdings"],

  commentary: `
    <h4>Yearly borrowing and total debt</h4>
    <p>"New bonds" is what the state borrows in a year to fill the gap between spending and income. It pays for
    about a quarter of the FY2027 draft. (F74) The total debt is a different number: the state and local
    governments together owe close to twice what Japan's whole economy produces in a year. (F61) The old bonds
    being rolled over are separate again, and a much bigger flow. (F01) First budget to first
    budget, FY2027 is up by about ¥10T. (F74) Against totals that include extra budgets, it is slightly down
    or slightly up, depending on what is counted. (F75)</p>

    <h4>Why borrow more when tax is at a record?</h4>
    <p>There are two readings. In one, spending that used to come in extra budgets is moving into the first
    budget, which makes it look bigger. The other is simpler: the year now costs more than
    tax covers, even at a record. The draft does not settle it: the Finance Ministry does not say how much spending was moved in. (F74)</p>

    <h4>What makes the debt heavier or lighter</h4>
    <p>The debt gets lighter, compared with the economy, when the economy grows
    faster in yen than the interest rate the state pays on what it owes, and when the yearly budget does not
    run short before interest. Today the first holds, and the second is close: the balance before interest was about zero in FY2025 and is
    put slightly below zero in FY2026. (F61, F29)</p>
    <p>Growth in yen was 4.6% in FY2025 on the latest figures. (F54) The average rate
    paid on all the debt, not today's bond yield, was only 0.9%. The yearly budget before interest, which
    officials call the "primary balance", was about even, with a small surplus projected from FY2027. (F61)
    The FY2027 draft makes that harder: the state's own main budget runs ¥5.2T short before interest, though part
    of that is spending moved in from extra budgets. (F74)</p>
    <p>The gap between growth and the rate is wide today because most bonds were sold near zero. It
    closes as old bonds roll into new ones near 3%. In the Cabinet Office's own baseline, where
    productivity keeps growing at today's slow pace, the average rate passes growth from FY2033, and the
    ratio climbs to 190.6% by FY2040. In its stronger growth case it keeps falling; in the weaker one it stops
    near 174%. This is the Cabinet Office's own
    projection, not a forecast made here. (F61) One reading is that the yardstick is soft now and
    tightens later, and that savers carry part of the cost, because deposit rates lag prices. (F29)</p>

    <h4>Which debt measure, and what changed</h4>
    <p>Different counts give different sizes, and none is "the" true one. The official count adds up what
    national and local governments owe, without subtracting anything they own; that is what "gross"
    means. (F29) The IMF counts more widely, including the pension funds: about 205% of GDP before
    subtracting what the government owns, about 132% after (both IMF estimates for 2025). The coverage
    differs, so the two are not put on one chart. (F62) The official count also leaves some spending out,
    such as reconstruction, green-transition and chip support. (F61)</p>
    <p>The yardstick itself changed. The old target was to balance the yearly budget before interest by a
    set year; it was promised for the early 2010s, then FY2011, FY2020 and FY2025, and was demoted to an
    indicator in 2026. (F37) A new fund of "bridge bonds", borrowing for economic security that is meant to
    be repaid later from the BOJ's stock-fund sales, sits outside the official target figures. (F29) The first ¥1.9T is planned for
    FY2027, on top of the ¥39.5T, with no repayment date in the papers. (F75)</p>

    <h4>Who holds it</h4>
    <p>The BOJ still holds the largest share, but it is falling as it buys less: 46.70% of bonds in June,
    45.19% in September. Foreign investors hold a small slice of bonds and a bigger one of short-term bills
    (under a year), which is why the two counts differ. (M65, M84) Banks, pension funds and households have
    filled the gap. (M84) The Finance Ministry has cut long-bond sales to match thinner long-term demand. (F24) For FY2027 it plans to
    sell ¥15.5T to individuals and small buyers, up from ¥5.9T in this year's first plan, while market auctions stay
    flat. (F75) On paper, that covers the whole rise in bond sales. Actual sales were ¥9.31T from April to December 2026,
    so the target needs a faster pace. (F75)</p>

    <h4>What argues against alarm</h4>
    <p>Japan owns far more abroad than it owes: net
    external assets of about ¥514T, among the largest in the world. (M80, M66) Households hold ¥2,522T in
    financial assets, ¥1,122T of it in cash and deposits. (H73) Firms are far sturdier than in 1990: equity
    was about 19% of assets then, 41.8% now. (H69) Jobs are not the strain either: unemployment was 2.5% in
    2025 and 2.4% in October 2026. (H81) And inflation itself helps: the economy grew 4.6% in yen in
    FY2025, which pulls the ratio down. (F54) One reading that points the same way: a debt in yen and
    mostly owned at home is harder to run from than one owed abroad.</p>

    <h4>Where it pushes next</h4>
    <p>The interest bill (measured: MOF's own projection takes interest to ¥21.6T by FY2029). (F34) Bond
    auctions and yields, as the BOJ steps back (measured: its share is falling). (M84) Savers' real returns
    (a reading, not measured here).</p>

    <h4>What to watch</h4>
    <div class="marks">
    <p class="tighter"><b>Tighter if both happen</b><br>1. the debt ratio for FY2026 comes in above 188.4% of GDP (F61)<br>
    2. new bonds for FY2027 end up above ¥39.51T once extra budgets are added (F74)</p>
    <p class="easier"><b>Easier if both happen</b><br>1. the debt ratio comes in below 187.6%, what the Cabinet Office already projects (F61)<br>
    2. new bonds for FY2027 stay within ¥39.51T (F74)</p>
    </div>
    <p class="cap">Our own cut-offs, not official ones. If only one happens, the picture is unclear. The Cabinet Office usually updates the ratio in the summer. (F61)</p>
    <p>Also: monthly bond sales to households, against the roughly ¥1.29T a month the plan needs, and whether the law for the bridge bonds sets a repayment date. (F75)</p>`
};
