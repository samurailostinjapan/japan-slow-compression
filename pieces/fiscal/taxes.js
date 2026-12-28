PAGES["fiscal/taxes"] = {
  draft: true,
  sources: ["F74", "F32", "F15", "F54", "F58", "F57", "F60", "F19", "F52", "F56", "F63", "H58"],
  status_note: "For the state: tax came in at a record ¥84.2T in FY2025, up from ¥75.2T, and FY2026 tax to the end of October was 11.5% higher than a year earlier (F54).",
  status_as_of: "Dec 25, 2026",

  trend: `
    <p><b>Record after record, much of it from prices.</b> The state collected about half as much tax
    again in FY2025 as ten years earlier, the sixth record in a row. For five years running, more came in
    than the budget planned. (F32) The government now expects ¥94.1T for FY2026 and ¥99.76T for FY2027. (F74)</p>`,

  data: `
    <img src="charts/fiscal/taxes-c1.svg" alt="Tax revenue settled vs first estimate FY2015-2027">
    <p class="cap">National tax for the main budget, trillion yen. FY = fiscal year, April to March. FY2026 and FY2027 show only the first estimate; FY2027 is a draft (F32, F74).</p>
    <p><b>In plain terms:</b> for every two yen of tax in FY2015, the state took in about three in FY2025.
    (F32)</p>
    <p><b>What came in:</b> FY2025 ¥84.2T. Income, corporate and consumption tax each brought in over ¥20T.
    (F15, F32)</p>
    <p><b>The pattern:</b> FY2021–25 beat the first estimate every year, by about ¥6T on average. Before that,
    it went both ways. (F32)</p>
    <p><b>Right now:</b> FY2026 to October up 11.5% on a year earlier. (F54) The full-year estimate was raised from
    ¥83.74T to ¥94.1T in December. (F74)</p>
    <p><b>Next year:</b> ¥99.76T in the FY2027 draft, even with the food-tax cut. (F74)</p>
    <img src="charts/fiscal/taxes-c2.svg" alt="Index FY2012=100: firms' ordinary profits rise to 258 by FY2025 while the national corporate tax rate falls to 91">
    <p class="cap">Both lines start at the same point, so what matters is how far each one moves.
    Index, FY2012 = 100, so two different units fit one chart. Ordinary profits of all firms
    outside finance, and the national corporate tax rate. Profits are not the same as taxable income
    (F63).</p>
    <p><b>Rate and profits:</b> the national corporate tax rate went from 30% to 25.5% in FY2012 and 23.2%
    from FY2018. Firms' ordinary profits went from ¥48.5T in FY2012 to ¥124.8T in FY2025, about 2.6 times.
    (F63)</p>
    <p class="cap">One rough reading, not an official split: real growth explains about a tenth of FY2025's
    rise, prices and other factors the rest. (F54)</p>`,

  affects: ["fiscal/budget", "fiscal/debt", "fiscal/defense", "fiscal/food-tax-cut",
            "household/real-wages", "fx/yen-level"],

  commentary: `
    <h4>Three figures for every year</h4>
    <p>This is the tax the national government collects for its main budget. For every two yen of it ten
    years ago, the state now takes in about three. (F32) Each year has three figures: a
    first estimate in the budget, a revised one during the year, and the settled amount after the year
    ends. The chart compares the first and the last. (F32)</p>

    <h4>Why tax beats the first estimate</h4>
    <p>From FY2021 to FY2025 the settled amount beat the first estimate every year. In shock years it went
    the other way: FY2019 came in ¥4.1T short. (F32) The estimate trails the economy in yen: too low when
    prices rise, too high when a shock hits. Corporate tax drives most of the surprise; consumption tax,
    the sales tax paid at the till, is the steady line. (F32) One analyst reads the low first estimates as
    deliberate, with the windfall later paying for extra budgets. (F32)</p>

    <h4>Why it keeps rising</h4>
    <p>In FY2025 the economy grew 4.6% in yen but only 1.2% after prices. (F54) Tax is charged on yen, not on
    real output, so higher prices raise it directly. A rough split of the rise: about a tenth from real
    growth, about a third from prices, the rest from a one-off 2024 tax cut ending and profits growing faster
    than the economy. This is a reading, not an official split. (F54)</p>

    <h4>Corporate tax and the yen: a link, not a proof</h4>
    <p>From FY2012 to FY2025 the dollar went from about ¥83 to about ¥151, and corporate tax more than doubled,
    from ¥9.8T to ¥21.7T. (F54) A cheaper yen does lift exporters' yen earnings. But this is a correlation,
    not a measured cause.</p>
    <p>Two other things moved in the same years. Firms' ordinary profits rose about 2.6 times, from ¥48.5T
    to ¥124.8T, with the cycle and with firms' own changes; they dipped in FY2019 and FY2020 and have set a record
    every year since FY2021. And the rate was cut in steps: the national rate from 30% to 23.2%, the
    combined national and local rate from 34.62% in FY2014 to 29.74%. (F63) The cuts pull tax down, but
    they came with a broader base, such as limits on carrying past losses forward, so tax per yen of
    profit fell less than the rate. Ordinary profits also include dividends from foreign subsidiaries,
    much of which is not taxed. (F63) This page does not split those effects; the chart sets them side
    by side and does not show cause and effect.</p>
    <p>The clearer yen link is at customs: ¥11.5T of consumption tax was collected on
    imports in FY2025, and higher import prices raise it directly. (F54)</p>

    <h4>Who is paying</h4>
    <p>Tax withheld from pay rose 15.3% in the year to June 2026, partly a rebound from the one-off 2024
    cut. (F60) Meanwhile households saved only 1.3% of their income in spring 2026. (F54) Rising tax with
    thin saving is one place the squeeze shows (a reading).</p>

    <h4>The other side</h4>
    <p>Real household income was still rising slowly in spring 2026. (F54) Spending is not: it slipped 0.2% in July to
    September, and in October household spending was 1.4% lower than a year earlier. (H58) Strong tax is also
    what makes the debt easier to carry for now (a reading): it is the main reason the budget has room at
    all.</p>

    <h4>Revenue is being counted on</h4>
    <p>Rising tax is now part of other plans. The defense plan counts just under ¥4T over five years from
    higher revenue of existing taxes, (F56) plus a possible corporate tax rise later. (F52) One reading is
    that this bets on prices and a weak yen continuing to lift tax. (F52) Taxes already set for defense
    include a corporate surtax from April 2026 and a defense income tax from January 2027. (F19)</p>

    <h4>The draft for next year</h4>
    <p>The December draft puts FY2027 at ¥99.76T. Most of the jump from this year's first budget has
    already happened: ¥10.3T of the ¥16.0T is in the raised FY2026 estimate. (F74) Corporate tax brings in ¥8.3T more and
    income tax ¥6.6T more, while consumption tax falls ¥0.4T because of the food-tax cut. (F74)</p>
    <p>The draft assumes the strong years go on. The food-tax cut also costs less in its first budget year, ¥2.0T, than
    in a full year, about ¥4T, so FY2028 starts with that extra loss. (F74)</p>

    <h4>Where it pushes next</h4>
    <p>Higher tax eases the budget and the debt for now (measured). Households feel much of it as
    prices (a reading), and defense funding leans on it (measured: in the government's plan). (F56)</p>

    <h4>What to watch</h4>
    <div class="marks">
    <p class="tighter"><b>Tighter if both happen</b><br>1. the FY2027 estimate is cut below ¥99.76T during the year (F74)<br>
    2. tax received so far in the year falls below a year earlier (F54)</p>
    <p class="easier"><b>Easier if both happen</b><br>1. FY2026 tax reaches ¥94.1T, known in summer 2027 (F74)<br>
    2. tax received so far stays above a year earlier; to October it was up 11.5% (F54)</p>
    </div>
    <p class="cap">Our own cut-offs, not official ones. If only one happens, the picture is unclear.</p>
    <p>A cut to the estimate would be the first sign that the lift from prices is reversing. (F32)</p>`
};
