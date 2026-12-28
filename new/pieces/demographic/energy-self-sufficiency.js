PAGES["demographic/energy-self-sufficiency"] = {
  draft: true,
  sources: ["D56", "D57", "D58", "D59", "D60", "H80", "H79", "H68"],
  status_note: "Japan's energy self-sufficiency rose from 16.3% to 16.6% in FY2025, the highest since FY2010, and fuel's share of the import bill was 19.3% in January–October 2026 against 19.6% a year earlier (D56, D59).",

  trend: `
    <p><b>Climbing back from a low, but most of Japan's energy still comes by ship.</b> Japan makes
    about a sixth of its own energy, up from a low of 6% in FY2014. About four-fifths of what it uses
    is still oil, coal and gas bought abroad, and almost all its crude oil comes from the Middle
    East.</p>`,

  data: `
    <img src="charts/demographic/energy-self-sufficiency-c1.svg" alt="Energy self-sufficiency FY1990-FY2025, total and without nuclear, with the FY2040 outlook of 30-40%">
    <p class="cap">Share of Japan's energy produced at home, by fiscal year (FY = April to March),
    every year FY1990–FY2025; FY2025 is preliminary. Grey leaves nuclear out. Natural Resources and
    Energy Agency (ANRE), on the International Energy Agency's basis (D56).</p>
    <p><b>The long path:</b> 58% in 1960, 9% in 1973, about 20% in FY2010, a low of 6.3% in FY2014,
    16.6% in FY2025 (preliminary). The years before 1990 come from a different source, so they are
    not on the chart. (D56)</p>
    <p><b>How much is nuclear:</b> 6.8 of the 16.6 points. Without nuclear the rate is 9.8%, up from
    about 4% in 2000, almost all from solar and other renewables. (D56)</p>
    <p><b>What Japan burns:</b> oil, coal and gas were 79.9% of supply in FY2025. (D57) Crude oil
    from the Middle East: 95.9% in FY2024, a record, and 93.1% in FY2025. (D58)</p>
    <img src="charts/demographic/energy-self-sufficiency-c2.svg" alt="Mineral fuel import bill in trillion yen, calendar years 1988-2025">
    <p class="cap">Imported oil, liquefied natural gas (LNG), coal and LPG, in yen at the border,
    calendar years. The yen amount mixes world prices, the exchange rate and how much was bought.
    Finance Ministry customs data (D59).</p>
    <p><b>The bill:</b> about one yen in five Japan spends on imports goes on fuel (19.5% in 2025), down
    from over a third at the 2008 peak (35.0%). In yen: ¥22.2T in 2025, below the 2022 high of ¥33.7T.
    (D59)</p>
    <p class="cap">The rate is rising. The bill fell through 2025 but is rising again in 2026, while the
    dependence on one region is near its highest ever.</p>`,

  affects: ["fx/yen-level", "household/fuel-subsidies", "household/power-subsidies", "fiscal/budget"],

  commentary: `
    <h4>What counts as home-made</h4>
    <p>Of every six units of energy Japan uses, about one is made at home. (D56)
    Energy self-sufficiency is the share of all the energy Japan uses that it produces itself:
    hydro, solar, wind, the little coal, oil and gas still found at home, and nuclear. Nuclear counts
    as home-made even though the uranium is imported, because a reactor's fuel lasts years. That is
    the International Energy Agency's rule, and the number the government quotes. (D56) Some count
    nuclear as imported; the grey line on the chart shows that view.</p>

    <h4>From coal country to an importer</h4>
    <p>In 1960 Japan made 58% of its own energy, mostly from its own coal mines. Within 13 years oil
    had taken over, and by the 1973 oil shock the rate was 9%. (D56) Nuclear brought it back to about
    20% for two decades. When the reactors stopped after the 2011 Fukushima accident, it fell to 6.3%,
    with nuclear at zero. (D56) Since then restarts and solar have lifted it to 16.6%. (D56)</p>

    <h4>Still about 80% fossil, and from one region</h4>
    <p>After 1973 Japan moved from oil to coal and LNG, which spread the risk across fuels. (D57) It
    did not spread it across sea lanes. The Middle East share of crude fell to a low of 67.9% in
    FY1987, then climbed back as other suppliers faded, to a record 95.9% in FY2024. (D58) This year
    it dropped to 58.9% in July only because Middle East shipments were disrupted, then came back to
    79.1% by October. (H68)</p>

    <h4>Where the yen and energy meet</h4>
    <p>Fuel is paid for in dollars, so the yen bill moves with three things at once: world prices, the
    exchange rate, and how much is bought. The 2022 peak of ¥33.7T came from a weak yen and a fuel
    spike together. (D59) Japan bought over a third less crude in FY2022 than in FY2000 (D58), yet the
    2025 bill in yen was about 2.7 times the 2000 bill. (D59) A weaker yen reaches this bill directly.
    See the yen page for the exchange rate itself.</p>

    <h4>Kerosene in snow country</h4>
    <p>For a household in Hokkaido or Tohoku, energy means heating oil for months. The kerosene price
    index hit 118.9 in November 2026, its highest since the series began in 1970, up 19.9% in a year,
    while gasoline held flat. (H80) An 18-litre can cost about ¥2,654 nationally in mid-December.
    (H79) The <a href="#/household/fuel-subsidies">fuel subsidies page</a> explains why gasoline held
    and kerosene did not.</p>

    <h4>The government's outlook</h4>
    <p>The 7th Strategic Energy Plan puts self-sufficiency at about 30–40% in FY2040, with nuclear
    making about 20% of electricity, roughly double today's share. (D60) It is an outlook worked back from
    the plan's climate goal, not a forecast: "not a cap or upper limit", reached "if a certain level of
    technical progress is achieved". (D60) From 16.6%,
    it needs roughly 0.9 to 1.6 points a year. The pace since FY2014 has been about 0.9, much of it from
    restarts, so the low end needs that pace to hold and the high end needs a much faster one (a reading).
    (D60)</p>

    <h4>The other side</h4>
    <p>The direction is better than it looks (a reading the numbers below support). The rate has more than doubled since FY2014. (D56)
    Fossil fuels' share, 79.9%, is the lowest since FY1998, and oil's share fell from 75.5% in FY1973
    to 34.4%. (D57) Japan also uses about a quarter less energy than at its FY2004 peak. (D57) There
    is also a plan with numbers in it. (D60)</p>

    <h4>Where it pushes next</h4>
    <p><b>The yen (measured):</b> the fuel bill rises with a weaker yen, as in 2022. (D59)
    <b>Household bills (measured):</b> kerosene and power prices follow import costs, as the price
    index shows. (H80) <b>The budget (a reading):</b> each price spike has been met with subsidies,
    and those are paid from the state budget.</p>

    <h4>What to watch</h4>
    <p>The final FY2025 figure comes out next spring. (D56) The Middle East share will be worth
    checking once shipments settle, (H68) and the kerosene index through the winter. (H80)</p>`
};
