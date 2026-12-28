PAGES["jgb/bond-yields"] = {
  draft: true,
  sources: ["M90", "M05", "M06", "F21", "M29", "M46", "M85", "M82", "M77", "F09", "F14", "F34", "F74", "M49"],
  status_note: "Over the past year the 10-year yield rose from 2.066% to 2.733% and the 30-year from 3.354% to 3.953% (month-end Dec 2025 to the Dec 18, 2026 close), even after the 10-year eased back from its 3.111% peak on Oct 7 (M90).",

  trend: `
    <p><b>Above 3% for a few weeks, then back below.</b> Japan's 10-year government bond yield passed 3%
    in September, the first time in about 30 years, and closed at its high in early October. (M05, M46)
    Since late October it has closed below 3%, moving between about 2.6% and 2.9%. (M46, M85)
    That is still well above what the government planned on two years ago.</p>`,

  data: `
    <img src="charts/jgb/bond-yields-c1.svg" alt="10-year and 30-year JGB yields, month-end, January 2013 to December 2026: the 10-year below zero in 2016 and 2019, near zero until 2021, then up to about 3% in 2026">
    <p class="cap">A bond's yield is the return investors get for lending to the government. Higher means borrowing
    costs more.
    10-year and 30-year government bond yields, closing level on the last trading day of
    each month, January 2013 to December 18, 2026. MOF's benchmark yields (M90). These come from MOF's
    own yield curve, not one particular bond, so they can differ by a few hundredths of a point from the
    quotes in news reports. From September 2016 the BOJ held the 10-year near zero on purpose,
    loosened that cap in December 2022 and July 2023, and ended it in March 2024. The flat stretch is a
    policy cap, not a quiet market. (M90)</p>
    <p><b>In plain terms:</b> lending the state money for ten years now earns a little under 3% a year;
    for most of 2016–2021 it earned close to nothing. (M90)</p>
    <p><b>High and low:</b> 3.111% on October 7, 2026 was the highest close in these years; the lowest
    was −0.297% on July 27, 2016. In 2026 so far it has averaged 2.624%, against 0.715% in 2013. (M90)</p>
    <p><b>What the government planned on:</b> for this fiscal year, MOF assumed a 10-year rate of 2.3%
    back in 2024. By 2026 it used 3.0%, for next year's budget request 3.8%, and in the draft a
    reported 3.9%. (F34, F14, F74)</p>
    <p><b>The 30-year:</b> a record of about 4.2% in October; 3.953% at the close on December 18. (F09, M90)</p>
    <p class="cap">Two numbers for the peak: a press report puts the 10-year high at 3.115% in September
    (M82); MOF's daily closes give 3.111% on October 7 (M46). The first is likely a high during the day,
    the second a close.</p>`,

  affects: ["fiscal/interest-cost", "fiscal/budget", "fiscal/debt", "household/mortgages",
            "monetary/boj-rate", "jgb/auctions", "jgb/foreign-buyers"],

  commentary: `
    <h4>What the state pays to borrow</h4>
    <p>A bond yield is the yearly return a buyer gets for lending to the government at today's price.
    When bond prices fall, yields rise. The 10-year yield is Japan's main long-term rate: fixed mortgages
    and company loans tend to follow it. For the state, the 10-year yield is the price of borrowing for ten years, now a
    little under 3% a year after years near zero. (M90) Moves are often counted in "basis points": one
    basis point is a hundredth of a percentage point. (M46)</p>

    <h4>The climb to 3%</h4>
    <p>On September 1, during a global bond selloff, the 10-year touched 3% for the first time in about
    30 years. An auction of new 10-year bonds that same day still drew strong demand. (M05, M06) The
    closing high came on October 7, at 3.111%. (M46) The 30-year reached 4.235% on October 5, as the
    prime minister pledged fiscal discipline while planning large spending. (F09)</p>

    <h4>Why it fell back</h4>
    <p>From October 7 to November 6 the 10-year fell 41.5 basis points, to 2.696%. Bets on an early BOJ
    rate rise faded, the BOJ held still on October 30, and a US tech selloff sent money into safe bonds.
    In the following week it rose about 20 basis points again. One reading: much of the swing came from
    abroad and from guesses about the BOJ, not from worry about Japan alone. (M46)</p>

    <h4>December: following the US</h4>
    <p>In December the 10-year closed between about 2.6% and 2.8%. (M90) On December 11, 16 and 17 the gap to
    the US 10-year stayed at 2.29 points, so the rise on the 17th matched a US move. When the BOJ raised
    its rate to 1.5% on December 18, long yields barely moved. The hike was expected. (M85)</p>

    <h4>What the government planned on</h4>
    <p>The rate MOF plans on keeps moving up. The 3.8% used for next year's request, now a reported 3.9% in
    the draft, is a cushion set above the market, so the budget line is likely higher than the interest
    that will actually be paid. (F14, F74)</p>

    <h4>Why higher yields arrive slowly</h4>
    <p>A higher yield applies only to new bonds. Old bonds with low rates are replaced a slice at a
    time. That is why this year's budget for debt service (interest plus repaying part of the principal)
    came in a little below the path MOF drew in 2024, despite higher yields. (F34) The part to watch is
    interest. In MOF's 3% case it rises from ¥13.0 trillion this fiscal year to ¥21.6 trillion in
    FY2029: from about one yen in six of tax revenue to more than one in five. (F34)</p>

    <h4>What pushes the other way</h4>
    <p>Foreign investors bought a record net ¥17.3 trillion of long-term Japanese bonds in the year to
    December 5, so there is still demand. (M82) Even so, Japan's 10-year still pays about half the US
    rate. (M77) And the yield has fallen back from its high instead of climbing step by step.</p>

    <h4>Where it pushes next</h4>
    <p><b>The budget (in MOF's own numbers).</b> Each year more cheap old debt is replaced at today's rates,
    so the interest bill keeps growing even if yields stop rising. That money cannot go elsewhere.
    (F34)</p>
    <p><b>The BOJ (a reading).</b> On November 13 the 2-year yield was 1.882%. One reading: markets
    expected the BOJ's rate to be around 1.8–2.1% by late 2027 to 2028. (M46) There is also a press
    report, based on unnamed sources, that the prime minister asked the BOJ governor in May to buy bonds
    if needed to hold down long rates. It is not confirmed, and the BOJ denies any link to its later
    decisions; this page does not rest anything on it. (M49)</p>
    <p><b>Mortgages and loans (the usual pattern).</b> Fixed mortgage and business loan rates tend to
    follow long yields, so the same move reaches households and firms.</p>

    <h4>What to watch</h4>
    <p>Whether the 30-year rises while the 10-year holds still. That would point more to worry about
    government debt than to the BOJ. It has happened mildly: from October 30 to December 18 the 10-year slipped from 2.817%
    to 2.733% while the 30-year edged up from 3.908% to 3.953%. (M90) At the close on December 18 they stood at 3.953% and 2.733%. (M90)
    The 2.69% often quoted for that day was a price at the time of the BOJ decision, not the close. (M85)
    And after a bad
    day, whether yields come all the way back or settle a little higher each time.</p>`
};
