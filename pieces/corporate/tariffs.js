PAGES["corporate/tariffs"] = {
  draft: true,
  sources: ["H39", "H71", "H60", "H72", "H45"],
  status_note: "The tariff on most Japanese goods rose from 10% to 12.5% in July 2026 after a court ruling had cut it in February, so over the full year it is probably lower than the roughly 15% of late 2025, and large manufacturers' mood hit its best since 1991 (H39, H71).",

  trend: `
    <p><b>The US tariff is stepping back up, and so far firms are staying calm.</b>
    The tariff on most Japanese goods fell to 10% in February, rose to 12.5% in July, and a US
    proposal would take it to 15%. Cars, steel and chips sit under a separate rule.</p>`,

  data: `
    <img src="charts/corporate/tariffs-c1.svg" alt="US tariff on most Japanese goods: 10% Feb-Jul 2026, 12.5% since July 24, proposal up to 15%">
    <p class="cap">Combined US tariff on Japanese goods other than cars, steel, chips and a few others, %.
    The last bar is a proposal, not in force. USTR (H39).</p>
    <p><b>Now:</b> 12.5% since July 24, after a US court ruling in February threw out the earlier tariffs. (H39)</p>
    <p><b>The proposal:</b> up to 15%, all charges combined. Public comments are due January 5, 2027;
    no start date is set. (H39)</p>
    <p><b>How firms feel:</b> large manufacturers' mood in the BOJ's December survey was the best since
    1991. (H71)</p>
    <p class="cap">Mixed signals: the tariff is going up, big-firm mood is at a 35-year high, and two
    surveys disagree on carmakers. (H71, H60)</p>`,

  affects: ["fx/us-pressure", "fx/yen-level", "corporate/production-overseas",
            "household/real-wages", "political/approval"],

  commentary: `
    <h4>What this number is</h4>
    <p>The chart shows the combined US tariff on most Japanese goods: the normal base rate plus the extra
    charges on top. It leaves out goods under a separate US law, Section 232, which covers cars and car
    parts, steel, aluminium, copper, chips and patented medicines. Those are many of Japan's largest
    exports, so this number covers the rest of the trade. (H39)</p>

    <h4>How it got here</h4>
    <p>On February 20, 2026, the US Supreme Court ruled that the emergency-powers law used for the earlier
    tariffs did not allow them. The US replaced them with a temporary 10% tariff until July 23. From July
    24 the rate became 12.5%: the base rate plus a tariff from a forced-labor case. (H39) Each step had a
    different legal basis, which is why the rate moves in steps.</p>

    <h4>The proposal</h4>
    <p>On November 25 the US trade office proposed new tariffs on 14 economies. For Japan the cap is 15%,
    at most 2.5 points more than today, and only on goods outside cars, steel and chips. It is not in
    force. Hearings start January 25, 2027. (H39)</p>

    <h4>The reasons it gave</h4>
    <p>The list of reasons is unusual: the US named Japan's "financial repression" and its push
    for households to invest as unfair practices. (H39) Financial repression means keeping interest rates
    below inflation, which makes government debt easier to carry while savers lose buying power. The
    investment push moves household savings into shares, much of it abroad. Both are part of how Japan
    carries its debt. If they become bargaining points, trade talks become talks about Japan's debt too.</p>
    <p>Tokyo's reply was mild. The government said Japan "does not have structural excess production
    capacity" and will file comments. A press report (Jiji) said the bigger worry in Tokyo is more tariffs after
    the US midterm elections. (H39)</p>

    <h4>How firms are taking it</h4>
    <p>So far, calmly. The Tankan is the BOJ's big quarterly business survey; its mood score is the share
    of firms saying conditions are good minus the share saying bad. In December, large manufacturers
    rose to +27, the best since 1991, and large carmakers to +15. (H71) A smaller Reuters survey the week
    before had carmakers at 0, but only 217 firms answered, and samples and timing differ. (H60, H71)
    In November, exports to the US rose 6.6% in value. (H72)</p>

    <h4>Why it looks so quiet</h4>
    <p>The change is small, the biggest export items sit outside it, and a weak yen helps exporters absorb
    it. That reading points toward calm, and so far the surveys back it. (H71) A second reading
    is that the tariff itself is not the pressure point. The pressure is slower: each step
    adds one more reason to build in the US instead of Japan, and the reasons now reach into how Japan
    manages its money.</p>

    <h4>Where it pushes next</h4>
    <p><b>US pressure and the yen</b> (a reading). If "financial repression" becomes a formal demand, it
    touches the low-rate setting that keeps Japan's debt affordable. <b>Making things abroad</b> (measured
    pull). In JBIC's survey of manufacturers, the US is now the second-favored place to expand. (H45)
    <b>Pay and politics</b> (a reading). Fewer new plants at home means slower pay growth in factory towns,
    and trade friction tests any government.</p>

    <h4>What to watch</h4>
    <p>The final US decision after the January hearings, whether the "financial repression" finding turns
    into a demand, and the March Tankan outlook for large manufacturers.</p>`
};
