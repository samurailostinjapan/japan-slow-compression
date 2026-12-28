PAGES["fiscal/budget"] = {
  draft: true,
  sources: ["F74", "F73", "F72", "F04", "F21", "F03", "F23", "F29", "F38", "F34", "F57", "F05", "P32", "F40", "F41", "F50", "F32"],
  status_note: "With extra budgets counted on both sides, the Finance Ministry puts the yearly gap before interest at ¥5.1T, down from ¥10.4T, though its count leaves out June's extra budget; the FY2027 draft also leans on ¥3.48T of returned fund money and ¥1.0T from the currency account that are hard to find twice (F74).",
  status_as_of: "Dec 25, 2026",

  trend: `
    <p><b>A much bigger first budget, partly because spending moved into it.</b> The FY2027 draft, adopted by the
    cabinet on December 25, is about a quarter bigger than this year's first budget. (F74) Part of that is spending that
    used to come later, in extra budgets; the Finance Ministry does not say how much. (F74)</p>`,

  data: `
    <p><b>In plain terms:</b> for every four yen in this year's first budget, the FY2027 draft has about five. (F74)</p>
    <img src="charts/fiscal/budget-c1.svg" alt="FY2026 first budget, FY2027 requests and FY2027 draft">
    <p class="cap">General account (the main budget, paid from tax and new bonds), trillion yen. FY = fiscal
    year, April to March. The draft still has to pass the Diet (F21, F74).</p>
    <p><b>The draft:</b> ¥151.66T, against ¥122.31T in this year's first budget. (F74) Ministries had asked for
    ¥143.07T, but some big items, such as the new defense plan, were sent in with no amount. (F21)</p>
    <p><b>With extra budgets counted:</b> ¥165.8T, against ¥140.6T a year earlier, up 18%. (F74)</p>
    <p><b>The cushions:</b> this year's two reserves were down to about ¥0.78T in November. (F38) The draft sets
    aside ¥4.5T for FY2027: ¥1.5T general and ¥3.0T for prices and the world situation. (F72, F74)</p>
    <p><b>Extra budget:</b> none planned in September, then ¥14.1T adopted alongside the draft, with no net new
    borrowing. (F05, F73)</p>
    <p class="cap">The first budget looks bigger partly because spending is moving out of extra
    budgets into it. (F03, F74)</p>`,

  affects: ["fiscal/debt", "fiscal/interest-cost", "fiscal/defense", "fiscal/social-security",
            "fiscal/food-tax-cut", "political/approval"],

  commentary: `
    <h4>How a Japanese budget gets made</h4>
    <p>Every August, each ministry sends the Finance Ministry its wish list. The Finance Ministry trims it,
    and a draft comes out in late December. During the year, "extra budgets" (supplementary budgets) are
    often added on top, usually in autumn. For FY2027 the ministries asked for ¥143.07T, (F21) and the draft came out higher, at ¥151.66T. (F74)
    Requests are usually trimmed, but this time some of the biggest had been sent in with no amount, and the
    draft filled them in. (F21)</p>

    <h4>Why the total is so big</h4>
    <p>Part of it is a change of habit. The Foreign Ministry asked for 48.9% more, because it moved money
    it used to get from extra budgets into its first request. (F03) The government now says it wants to
    stop leaning on extra budgets. (F29) That makes the first budget look bigger even if the year's total
    does not grow as much.</p>
    <p>Part of it is real. Against this year's first budget, defense rises by ¥3.9T, grants to local
    governments by ¥4.9T and interest on the debt by about ¥2.9T. (F74) Defense and interest are hard to cut once they are there. The grants
    mostly follow tax by law, so they would shrink if tax did (a reading).</p>

    <h4>This year's cushions ran down</h4>
    <p>A budget carries reserves for things nobody planned. This year there were two: a general reserve and
    a ¥2.5T reserve set up for the Middle East energy shock. By November most of both had gone, largely to
    winter electricity, gas and fuel help, leaving about ¥0.78T. (F38) The winter help was then stretched
    through March; a rough estimate puts that month alone above what the Middle East reserve has left. (P32)</p>

    <h4>The extra budget that wasn't going to happen</h4>
    <p>In September the government said the reserves would cover disasters, so no second extra budget was
    needed. (F05) As the reserves emptied, the extra budget came back: on November 24 the prime minister
    ordered one. (F29) It came to ¥14.1T, including ¥2.0T for a new Middle East reserve, ¥1.66T for fuel prices, ¥3.68T moved
    into a defense fund, ¥4.28T for local governments and ¥1.30T to repay debt. It was paid for with
    higher tax and last year's surplus. (F73) The government's private advisers also asked it to be ready to "swiftly review"
    policy, which usually reads as room to spend more. (F40)</p>

    <h4>Money that is hard to find twice</h4>
    <p>The ruling parties wanted unused money in government funds sent back. (F41) The draft takes back
    ¥3.48T, about three times the biggest past year, (F74, F50) and about ¥1.4T of that is spent again on matching items.
    It also uses ¥1.0T of the currency-reserve account's surplus that is normally kept back. (F74) If that money cannot be
    found again, FY2028 starts with a gap (a reading). Another idea is to pay
    for projects from later years' budgets instead of filling funds now. (F41) That moves the bill to later
    years; it does not make it smaller.</p>

    <h4>The other side</h4>
    <p>From FY2021 to FY2025, tax came in above the first estimate every year (measured). (F32) That windfall is what has paid for extra budgets so far, so a bigger first
    budget is not the same as a bigger hole (a reading). The draft also counts on that: it expects ¥99.76T of tax, against ¥94.1T now
    expected for FY2026. (F74)</p>

    <h4>Where the pressure sits</h4>
    <p>The headline total matters less than what is left after fixed costs. Interest is the cost that grows:
    ¥13.04T in this year's first budget, ¥15.90T in the draft, (F74) and ¥21.6T by FY2029 on the
    Finance Ministry's February path. (F34) One reading is that the budget becomes truly hard when
    interest and social security together take most of the tax. Paying for schools, roads and defense then
    means harder choices.</p>

    <h4>Where it pushes next</h4>
    <p>More borrowing: ¥39.51T of new bonds, against ¥29.58T in this year's first budget. (F74) Fewer choices in
    FY2028, when the one-off money is used up (a reading).</p>

    <h4>What to watch</h4>
    <div class="marks">
    <p class="tighter"><b>Tighter if both happen</b><br>1. the FY2027 gap before interest, with extra budgets counted, passes ¥10.4T (F74)<br>
    2. the FY2028 draft leans on more than about ¥4.5T of one-off money (F74, calculated)</p>
    <p class="easier"><b>Easier if both happen</b><br>1. that gap comes in at ¥5.1T or less (F74)<br>
    2. the FY2028 draft needs less than about ¥4.5T of one-off money (F74, calculated)</p>
    </div>
    <p class="cap">Our own cut-offs, not official ones. If only one happens, the picture is unclear. The FY2028 draft is due in December 2027.</p>
    <p>Also: whether the Diet passes the draft before April, and whether extra budgets really shrink in FY2027. (F29)</p>`
};
