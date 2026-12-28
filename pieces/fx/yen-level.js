PAGES["fx/yen-level"] = {
  draft: true,
  sources: ["M92", "M88", "M80", "M79", "M35", "M37", "H36", "M75", "M85", "M73", "M83", "H72", "M66", "M74", "M70", "F47", "F49", "M90"],
  status_note: "A dollar cost 155.86 yen on average in December 2025 and 161.14 in December 2026 so far, and every month since September has been weaker than the one before (156.39, 157.93, 159.01, 161.14) (M92).",

  trend: `
    <p><b>A dollar costs about 12% more yen than in spring 2025, even with rate rises.</b> A dollar cost
    about 144 yen on average in April 2025 and about 161 in December 2026. Compare only January 2025 with
    now, and the change looks small. In between, the yen first rose, then slid back. After the
    government's buying in summer 2026 it bounced, then drifted back toward its July low.</p>`,

  data: `
    <img src="charts/fx/yen-level-c1.svg" alt="Yen per dollar, monthly average, January 2025 to December 2026: from about 156 down to 144 in spring 2025, up to 162.5 in July 2026, back down to 156 in September, 161 in December">
    <p class="cap">Yen per US dollar, monthly average of the ECB reference rate (the one daily rate the
    European Central Bank publishes, in the late evening Tokyo time), January 2025 to December 2026;
    December covers the 1st to the 18th only. Higher means a weaker yen. One rate a day misses the swings
    within a day, so it can differ from news quotes. (M92)</p>
    <p><b>At the till:</b> something that costs $100 abroad cost about ¥14,400 in April 2025 and about
    ¥16,100 in December 2026, before any shipping or margin. (M92)</p>
    <p><b>The summer low:</b> about 164 yen per dollar in late July 2026, the weakest yen in nearly
    four decades. After the government bought yen, the dollar was down to about 155 by August 3. (M35, M37) On the
    ECB's daily rate, the weakest day was July 28, at 163.91. (M92)</p>
    <p><b>The slide back:</b> 157 at the end of September, 159 in late November, about 161.5 on
    December 18. (M80, M79, M88) As monthly averages: 156.39 in September, 161.14 in December so
    far. (M92)</p>
    <p><b>Rates moved, the yen did not:</b> the gap between the US and Japanese central banks' rates
    narrowed from about 4.25 to 2.75 percentage points over two years. The yen still ended weaker. (M88)</p>
    <p class="cap">Not one way: the yen got 3.3% stronger from end-June to end-September 2026, and over
    2025 as a whole it ended about flat. (M80, M88)</p>`,

  affects: ["household/food-prices", "household/fuel-subsidies", "household/power-subsidies",
            "monetary/boj-rate", "fx/intervention", "fiscal/food-tax-cut"],

  commentary: `
    <h4>What this number is</h4>
    <p>This is how many yen one US dollar costs. A higher number means a weaker yen: every dollar's worth
    of imported oil, gas, wheat or animal feed costs more yen. Japan buys much of its energy and food
    abroad, so this one number reaches almost every bill. A weak yen is not a crash; its cost builds up
    slowly.</p>

    <h4>The summer low and the bounce</h4>
    <p>In late July the dollar reached about 164 yen. (M35) The yen fell during a Middle East energy shock.
    In past shocks it often rose as money looked for safety; this time it did not. (H36) The government
    then bought yen for three days, and the dollar dropped to about 155. (M37) By the end of September it
    was 157, so for one quarter the yen actually got stronger. (M80)</p>

    <h4>Why higher Japanese rates did not lift the yen</h4>
    <p>The "rate gap" is the difference between interest rates in the US and in Japan. Money tends to
    flow toward the higher rate, so a wide gap weighs on the yen. The gap between the two central
    banks' rates shrank by about 1.5 percentage points over two years, yet the yen ended weaker. (M88)</p>
    <p>That central-bank gap is the simple version. Currency traders watch two other gaps more closely:
    the one on longer loans, such as 10-year government bonds, and that same gap after expected inflation
    (the "real" gap). They do so because that is what an investor actually earns by holding one currency
    over the other. Yet the 10-year gap closed too, from about 3.4 points in
    December 2024 to about 2.2 in December 2026, and the yen still weakened. (M90) So a shrinking gap was not enough.</p>
    <p>Markets trade where rates are going, not only where they are. The US central bank,
    the Fed, turned from cutting to raising, and raised again on December 9, to 4.0–4.25%. (M75)
    Japan's rate is 1.5%, so holding dollars still pays more. That remaining gap, and the steady yen selling described below,
    are the likelier reasons (a reading). Against that, without the Bank of Japan's
    three rate rises this year, the yen might be weaker still (a reading). (M88, M85)</p>

    <h4>Who is selling yen</h4>
    <p>Currency futures are bets on the yen, reported weekly by a US regulator. In the two weeks to
    December 8, big fund managers switched from betting on a stronger yen to betting on a
    weaker one. Fast-moving hedge funds did not pile in. (M79) On this data the slide looks more like ordinary money
    moving than a speculative attack (a reading).</p>
    <p>Trade adds steady selling: in November Japan paid 84% more for crude oil than a year before, for
    only 1% more oil, and importers need dollars to pay. (H72)</p>

    <h4>The other side</h4>
    <p>Japan is not short of money abroad. What Japanese own abroad, minus what foreigners own in Japan,
    came to about ¥514 trillion at end-September (measured). (M80) At end-2025 only Germany and China had
    more. (M66) More of the profit from Japanese firms abroad is also coming home: the share left abroad
    fell to 43.3% in the year to March 2025, the lowest since FY2012 (measured). (M74) These are slow
    supports for the yen, not a floor (a reading).</p>

    <h4>Why this makes the government's job harder</h4>
    <p>The Ministry of Finance (MOF) steps in against "disorderly", meaning sudden, moves. A slow slide
    driven by the dollar gives it little to point to, and Reuters says that makes intervention harder to
    justify and weaker if it comes. (M73, M83)</p>

    <h4>Where it pushes next</h4>
    <p class="cap"><i>Measured</i> = already seen in the data. <i>A reading</i> = a likely path, not yet seen.</p>
    <p><b>Prices</b> <i>(measured)</i>. In October, goods prices rose 3.2% while services rose 1.4%:
    costs pushed in from abroad, not wages pulling prices up. (H36) November's crude price in yen was a
    record; by the usual bill formula it reaches power and gas bills from February to April 2027. (H72)</p>
    <p><b>The BOJ</b> <i>(a reading)</i>. Governor Ueda says currency moves now affect inflation more
    than before. (M85) A press report, citing one person familiar with BOJ thinking, named 170 yen per
    dollar as a level that could make the bank move faster; that is not a BOJ statement. (M70)</p>
    <p><b>The budget</b> <i>(a reading)</i>. The food-tax cut is to be paid from the surplus of MOF's
    dollar fund, which is largest when the yen stays weak for a long time. (F47, F49)</p>

    <h4>What to watch</h4>
    <p>Whether the dollar passes 164 and whether the government steps in first (M35); whether fund
    managers' bets against the yen grow (M79); and the BOJ and Fed meetings in late January. (M85)</p>`
};
