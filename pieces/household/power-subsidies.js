PAGES["household/power-subsidies"] = {
  draft: true,
  sources: ["H74", "H80", "H07", "H68", "H72", "P12", "P32", "F38", "F73"],
  status_note: "Energy prices went from 3.1% below a year earlier in December 2025 to 7.7% above in November 2026, with electricity up 10.2% once support paused (H80, H74), and help resumed through March with no funding named (P32).",

  trend: `
    <p><b>Power and gas support switches on and off, and the price index jumps each time it
    switches off.</b> When summer support ended, November electricity prices were up 10% on a year.
    Winter support is back from December and now runs through March.</p>`,

  data: `
    <img src="charts/household/power-subsidies-c1.svg" alt="Electricity CPI, October vs November 2026">
    <p class="cap">How much more electricity cost than in the same month a year before.
    Electricity in the consumer price index, change from a year earlier. Statistics Bureau (H74).</p>
    <p><b>Per household:</b> January's support takes about ¥1,170 off the power bill of a home using
    260 kilowatt-hours a month. (H68)</p>
    <p><b>The jump:</b> electricity went from +1.6% in October to +10.2% in November; city gas was up
    11.7%. (H74)</p>
    <p><b>Winter support:</b> about ¥520 billion for December–February, which the government puts at
    about ¥7,000 per standard household over three months. Now extended through March. (P12, P32)</p>
    <p><b>The money:</b> the ¥2.5 trillion reserve set aside for the Middle East had ¥84 billion left
    after this use. (F38) The extra budget adopted on December 25 adds a new ¥2.0 trillion reserve, once parliament passes it. (F73)</p>
    <p class="cap">The support pulls the price index down while it runs and pushes
    it up when it stops, so monthly numbers swing.</p>`,

  affects: ["fiscal/budget", "household/real-wages", "monetary/boj-rate",
            "demographic/energy-self-sufficiency", "household/fuel-subsidies", "political/approval"],

  commentary: `
    <h4>A discount on each unit</h4>
    <p>The government pays power and gas companies to take a set amount off each unit on the bill.
    For electricity it is ¥1.0 per kilowatt-hour (the unit on your meter) for December use, and ¥4.5
    for January and February. For a home using 260 kilowatt-hours a month, January's discount comes to
    about ¥1,170. (H68) The government's figure of about ¥7,000 per household over three months (P12)
    is higher than the published rates give at typical use, nearer ¥3,800; the usage behind the
    ¥7,000 has not been made clear. (H68)</p>

    <h4>Why the index jumped</h4>
    <p>Summer support ended, and October bills hit records, up about ¥800–1,600 a month, partly
    because grid charges also changed. (H07) In November's price index, electricity jumped to +10.2%
    on a year earlier and energy as a whole to +7.7%. The core rate (all prices except fresh food) rose
    from 2.2% to 2.6%, and energy explains all of that rise. (H74)</p>
    <p>The other side (measured): the rate that also leaves out energy, which economists use to see underlying
    inflation, stayed at 2.2%. (H74) So November's jump says more about a subsidy switching off than
    about prices spreading.</p>

    <h4>Why bills lag the world</h4>
    <p>A power or gas bill in any month is based on fuel import prices of three to five months
    earlier: January 2027 bills reflect August–October 2026. So a weaker yen reaches bills in about
    three to five months, and a jump in oil in about four to nine, since gas contracts follow oil with
    a further delay. (H68) November's imported crude hit a record price in yen. By the same formula, that feeds
    bills from about February to April 2027, while support is still on. (H68, H72)</p>

    <h4>Paying for March</h4>
    <p>The old Middle East reserve had only ¥84 billion left. (F38) A March at
    January–February strength would cost roughly ¥235 billion, by a rough estimate, about three times
    what is left. The extra
    budget's new ¥2.0 trillion reserve would cover it, but parliament still has to pass it, and no sum has been set aside
    for March by name. (F73, P32)</p>

    <h4>The jump in bills moves later, but still comes</h4>
    <p>When support ends, the costs built up behind it reach bills at once. Without March, the step
    would have landed on April–May 2027 bills: about ¥1,170 a month more for a home using 260
    kilowatt-hours, in the same weeks as the food-tax cut. (H68) With March added, the step moves back
    about a month, probably past the April local elections. That is a reading of the timing, not a
    stated plan; the Middle East risk behind the extension is real. (P32)</p>

    <h4>Where it pushes next</h4>
    <p><b>Real wages</b> (simple arithmetic): support lowers measured prices, which helped real wages
    look better this year; when it ends, the same arithmetic runs the other way. <b>The BOJ</b>
    (measured): it has to look through swings that come from policy, not demand, as in November.
    (H74) <b>Budget and politics</b> (a reading): each extension is popular and each end is painful,
    which suggests a steady pull toward extending again.</p>

    <h4>What to watch</h4>
    <div class="marks">
    <p class="tighter"><b>Tighter if both happen</b><br>1. energy prices are up more than 7.7% on a year earlier (H74)<br>
    2. support ends and a typical power bill jumps by ¥1,170 a month or more (H68)</p>
    <p class="easier"><b>Easier if both happen</b><br>1. energy prices are up 2.2% or less on a year earlier (H74)<br>
    2. they stay there after support ends (H74)</p>
    </div>
    <p class="cap">Our own cut-offs, not official ones. If only one happens, the picture is unclear. A typical bill here means a home using 260 kilowatt-hours a month.</p>
    <p>Also: whether support ends after March or is extended again, (P32) and how March is paid for. (F38)</p>`
};
