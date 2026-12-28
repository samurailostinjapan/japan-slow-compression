PAGES["household/rent"] = {
  draft: true,
  sources: ["H26", "H25", "R13", "D15", "D16", "H41"],
  status_note: "Asking rents for Tokyo 23-ward flats were up 6.7% to 9.7% on a year earlier in September 2026, with small flats at a record ¥114,460 (H26).",

  trend: `
    <p><b>Rents for new tenants in Tokyo are rising fast; the official rent number barely moves.</b>
    People who move into a flat in Tokyo's 23 wards today pay about 7–10% more than a year ago. People
    who stay put mostly don't, so the price index shows only about 2%. These figures are for Tokyo
    only; other cities may differ.</p>`,

  data: `
    <img src="charts/household/rent-c1.svg" alt="Tokyo asking rents by size vs CPI rent, September 2026">
    <p class="cap">Asking rents are what a new tenant is offered. The official index also counts people in older
    leases, so it moves more slowly.
    Tokyo 23 wards only, September 2026; no comparable figures for Osaka or other cities
    here. At Home asking rents; Tokyo ward CPI rent (secondary report). (H26)</p>
    <p><b>Per month:</b> a one-room flat in Tokyo is now listed about ¥10,000 a month higher than a
    year ago. (H26)</p>
    <p><b>Asking rents:</b> a small flat of up to 30 square metres, the usual one-room home, was
    listed at about ¥114,000 a month in September, up 9.7%, a record. Larger flats rose about 7–9%. (H26)</p>
    <p><b>Buying instead:</b> a new condo in the 23 wards averaged about ¥179 million in the first
    half of this fiscal year, up 34.7%. (H26)</p>
    <p class="cap">The small dip in September did not last: in November every size of flat in the 23 wards was at a
    record, for the second month in a row. (H26)</p>`,

  affects: ["household/mortgages", "household/real-wages", "monetary/boj-rate",
            "demographic/foreign-workers"],

  commentary: `
    <h4>What landlords are asking</h4>
    <p>Someone renting a one-room flat in Tokyo today is asked about ¥10,000 a month more than a year
    ago. (H26) The rents here are asking rents: what landlords list for flats on the market in Tokyo's 23
    wards, management fees included. They come from At Home, a property listing firm. (H26) They show
    what someone moving in today is asked to pay, not the rents in signed contracts.</p>

    <h4>Why the official rent barely moves</h4>
    <p>The rent line in the price index covers all tenants, and most are in old contracts that rarely
    change. So it moves slowly: in Tokyo's wards it was up 2.0% in September. (H26) The second reason is
    weight: rent actually paid by tenants is only about 2% of the national price index. A much larger
    part, about 16%, is an estimate of what homeowners would pay if they rented their own homes. The index
    used for real wages leaves that estimate out. (R13)</p>

    <h4>Small flats first</h4>
    <p>The fastest rise is in the smallest flats, mostly homes for one person: young workers,
    students, people arriving in the city. (H26) This suggests the steepest rise lands at the start of
    working life, when there is the least room to absorb it.</p>

    <h4>Why rents are rising</h4>
    <p>Buying has moved out of reach for many. On top of condo prices, building costs rose about 5.5%
    in 2024, and housing starts in 2025 fell to a 20-year low, mostly because builders rushed ahead of
    a rule change. (D16) Loans are getting dearer as the BOJ raises rates. One reading of the chain:
    people who might have bought keep renting, and landlords facing higher costs reset rents when a
    tenant moves out. Investors are counting on higher rents too: Tokyo office and shop buildings trade at
    yields of 2.5–3%, about what a government bond pays, so the return depends on rents going up.
    (H41)</p>

    <h4>Who the newcomers are</h4>
    <p>Tokyo keeps growing while most of Japan shrinks, and much of that growth comes from abroad. In
    2025 foreign residents grew by about 62,000, while Tokyo as a whole grew by about 75,000. (D15)
    How much of rental demand that is has not been measured.</p>

    <h4>The other side</h4>
    <p>The September dip (measured) and a small dip in small flats in July looked like a pause, but by
    November every size was at a record again. (H26) One bank research arm expects 23-ward rents to rise about 11% by
    2030, about 2% a year, close to its wage forecast, so it sees the rent burden as roughly unchanged.
    That is a forecast (a reading), and a clear slowdown from today's pace. (H25)</p>

    <h4>Where it pushes next</h4>
    <p><b>Pay</b> (measured for movers): for anyone who moves, rent is rising far faster than pay, which
    real wages do not show. <b>Mortgages</b> (a reading): dearer loans keep people renting, and higher
    rents push some to buy on very long loans. <b>The BOJ</b> (a reading): if the homeowners' estimate
    in the index starts to climb, measured inflation rises with no cash changing hands.
    <b>Newcomers</b>: for anyone arriving, Japanese or foreign, the move-in price is the rent they meet
    first.</p>

    <h4>What to watch</h4>
    <div class="marks">
    <p class="tighter"><b>Tighter if both happen</b><br>1. asking rents in Tokyo keep rising faster than pay (H26)<br>
    2. the official rent line for Tokyo's wards goes above +2.0% (H26)</p>
    <p class="easier"><b>Easier if both happen</b><br>1. asking rents slow to about 2% a year, the forecast pace (H25)<br>
    2. the official rent line stays at +2.0% or less (H26)</p>
    </div>
    <p class="cap">Our own cut-offs, not official ones. If only one happens, the picture is unclear. Tokyo only, like the rest of this page.</p>
    <p>Also: whether asking rents keep setting records into the spring moving season. (H26)</p>`
};
