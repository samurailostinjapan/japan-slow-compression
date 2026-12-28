PAGES["fiscal/interest-cost"] = {
  draft: true,
  sources: ["F74", "F34", "F65", "F02", "F14", "F21", "F24", "M46", "F59", "F49", "F54", "M90", "M84", "M67"],
  status_note: "Interest actually paid rose from ¥7.9T in FY2024 to ¥9.1T in FY2025 (F65), and the FY2027 draft sets aside ¥15.90T, against ¥13.04T in this year's first budget (F74).",
  status_as_of: "Dec 25, 2026",

  trend: `
    <p><b>The interest bill is rising, though less is paid than budgeted.</b> In this year's first budget and in the FY2027 draft, about one yen
    in every six of tax is set aside for interest on the debt. (F74) On the Finance Ministry's own path that becomes more
    than one in five by FY2029, and next year's draft budget sits slightly above that path. (F34, F74)</p>`,

  data: `
    <p><b>In plain terms:</b> of every six yen of tax in the FY2027 draft, about one is set aside for interest. (F74) The money
    really paid has been lower: about one yen in nine in FY2025. (F65, F54) By FY2029, on the Finance Ministry's path, it is more than one in five. (F34)</p>
    <img src="charts/fiscal/interest-cost-c1.svg" alt="Interest actually paid FY2015-2025 and budgeted FY2015-2027, drawn as separate lines; with the FY2027 draft as the last budget point; the MOF projection for FY2027-2029 as its own line">
    <p class="cap">Interest only, trillion yen. FY = fiscal year, April to March. Three kinds of number,
    drawn apart on purpose: money actually paid (to FY2025), the first budget (to FY2027, a draft), and the Finance
    Ministry's February 2026 projection (FY2027–29). Only the first is money already paid (F65, F74, F34).</p>
    <p><b>Budget vs paid:</b> for ten years, FY2015–2024, the money actually paid came in below the budget
    every year. In FY2025, ¥9.1T was paid against ¥10.52T budgeted. (F65) For FY2026 the first budget had ¥13.0T;
    December's extra budget cut that to ¥11.8T. (F74)</p>
    <img src="charts/fiscal/interest-cost-c2.svg" alt="Interest and repayment, FY2026 budget and MOF projection to FY2029">
    <p class="cap">Repayment is paying back what was borrowed; interest is the price of borrowing it.
    FY2026 is the budget; later years are the Finance Ministry's February 2026 projection,
    not actual spending (F34).</p>
    <p><b>Interest:</b> ¥13.0T in FY2026, rising to ¥21.6T by FY2029 on MOF's path, which assumes the
    10-year yield climbs from 3.0% to 3.6%. (F34)</p>
    <p><b>Repayment:</b> about ¥18–20T a year, almost flat. (F34)</p>
    <p><b>The FY2027 draft:</b> interest ¥15.90T, up about ¥2.9T on this year's first budget. (F74) That is below
    the ¥16.59T the ministry asked for (F21) and slightly above the path's ¥15.5T. (F34) Press reports say it assumes a
    3.9% bond rate. (F74)</p>
    <p class="cap">Tax rises too: interest takes about the same share of tax in the draft as in this year's
    first budget, near one yen in six. (F74)</p>`,

  affects: ["fiscal/budget", "fiscal/debt", "fiscal/social-security", "jgb/bond-yields",
            "monetary/boj-rate", "jgb/auctions"],

  commentary: `
    <h4>Two bills in one line</h4>
    <p>In the first budgets, about one yen of tax in every six is set aside for interest. (F34, F74) As the
    year goes on the share can shrink: the latest FY2026 estimates are ¥11.8T of interest and ¥94.1T of tax, about one in
    eight. (F74) You will often see a bigger one, because the budget line called "debt
    service" adds a second item: money set aside each year to repay old bonds. Most old bonds are paid off
    by selling new ones anyway, so that part is closer to bookkeeping than to a cost. With it, the line
    takes over a third of tax. (F34) Interest alone, the real money paid to lenders, is the part that
    matters, and the part that grows.</p>

    <h4>Why interest is the part that grows</h4>
    <p>On MOF's own path, repayment barely moves, while interest climbs by about two-thirds in three years. (F34)
    The reason is how the debt is built. It is made of bonds sold over many years, many at rates near zero.
    Only the bonds that come due are replaced at today's rates, so the bill rises slowly at first, then
    steadily. You can see the turn in what was actually paid: it drifted down from ¥8.3T in FY2015 to
    ¥7.1T in FY2022 while old bonds rolled into near-zero ones, then rose to ¥9.1T by FY2025. (F65) That slow start is why the FY2026 budget came in below
    the 2024 projection. (F34) It is a delay, not a reprieve.</p>

    <h4>From the request to the draft</h4>
    <p>For FY2027 the ministry asked for ¥16.59T of interest. (F21) The draft has ¥15.90T, still well above
    this year's ¥13.04T. (F74) The request assumed a 3.8% rate on new bonds, (F14) the draft a reported 3.9%. (F74) That is a budgeting cushion, and an old habit: from FY2015 to
    FY2025 the money actually paid came in below the budget every year. (F65) The market 10-year was about 2.9% when this one was set in late August, passed 3.1% in October (M90) and
    fell below 2.7% in November. (M46) So money actually paid can come
    in lower. But the budgeted amount is what blocks other spending. (F14)</p>
    <p>The whole debt-service request, interest plus repayment, was above MOF's February path even in its
    "rates 2 points higher" case. (F02, F34) The draft came back to ¥34.67T, (F74) almost exactly the path's ¥34.7T. (F34)</p>

    <h4>Selling shorter brings rates in faster</h4>
    <p>The ministry is selling about a third fewer long bonds than two years ago, and leans on shorter ones. (F24) A
    new 2-year bond with a rate that resets every six months starts in 2027. Shorter debt is easier to sell,
    but each BOJ rate rise reaches the interest bill sooner. At likely sizes the effect is small for now. (F24)</p>

    <h4>It shows up in other places too</h4>
    <p>The account that funds grants to towns pays interest on its own short borrowing: ¥57bn in FY2023,
    ¥647bn in the FY2027 draft, (F74) out of the same pot as the grants. (F59) The account that holds Japan's
    dollar reserves also pays more interest on the bills it sells. (F49)</p>

    <h4>The other side</h4>
    <p>Two things work the other way. Tax is growing too, and faster than planned: the draft expects
    ¥99.76T in FY2027, (F74) already more than the ¥95.5T MOF's February path had for FY2029. (F34) If that holds, interest takes a
    smaller share of tax than the path shows. And interest paid to Japanese savers, banks and pension
    funds partly comes back as income and tax (a reading: how much is not measured here). The BOJ, the largest holder
    with about 45% of the longer bonds, (M84) earned ¥2.52T on them in the year to March 2026 and paid ¥1.83T into the
    national budget. (M67) That payment is likely to shrink as rate rises make the BOJ pay banks more on their deposits (a reading). On the February projection, interest still grows faster than tax. (F34)</p>

    <h4>Where it pushes next</h4>
    <p>Every yen of interest is a yen not spent elsewhere: the budget, social security and defense
    (measured: it is in MOF's own path). (F34) It also ties the budget to the BOJ: a rate rise that cools
    prices also raises this bill (a reading). Pointing the other way: actual payments have come in below
    budget for a decade, so the money paid may again trail the budget line (a reading). (F65) A bill near
    the "2 points higher" case is a stress path, not the base case. (F34)</p>

    <h4>What to watch</h4>
    <div class="marks">
    <p class="tighter"><b>Tighter if both happen</b><br>1. interest really paid in FY2026 takes more than one yen in nine of tax, the FY2025 share (F65, F54)<br>
    2. the Finance Ministry's February projection puts FY2029 interest above ¥21.6T (F34)</p>
    <p class="easier"><b>Easier if both happen</b><br>1. interest really paid takes less than one yen in nine of tax (F65, F54)<br>
    2. the February projection puts FY2029 below ¥21.6T (F34)</p>
    </div>
    <p class="cap">Our own cut-offs, not official ones. If only one happens, the picture is unclear. The latest FY2026 estimates point to about one yen in eight. (F74)</p>
    <p>Also: how big the new 2-year bond is. (F24)</p>`
};
