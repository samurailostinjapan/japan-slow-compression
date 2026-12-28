PAGES["household/food-prices"] = {
  draft: true,
  sources: ["H46", "H08", "H23", "H04", "H72", "H20", "P28", "P17", "P30", "H74"],
  status_note: "Food inflation without fresh food slowed from 6.7% in December 2025 to 2.1% in November 2026, helped by a sharp fall in rice prices (H74), but makers have lined up 4,144 price rises for January–April 2027, about four times the 1,044 a year earlier (H46).",

  trend: `
    <p><b>Food is still getting dearer, but more slowly, and the next round is already booked.</b> About 4,000 more
    items are set to rise in January–April 2027, four times as many as a year earlier, many of them
    timed just before the food-tax cut in April.</p>`,

  data: `
    <img src="charts/household/food-prices-c1.svg" alt="Planned food price hikes Jan-Apr 2026 vs 2027">
    <p class="cap">Food and drink items with planned price rises, Teikoku Databank survey of 195 makers (H46).</p>
    <p><b>Lined up:</b> 4,144 items in January–April 2027, against 1,044 counted a year earlier.
    Bread, processed foods, drinks and seasonings lead. (H46)</p>
    <p><b>This year:</b> more than 20,000 items had been announced for 2026 by the end of September.
    (H08)</p>
    <p><b>The official rate:</b> without fresh food, food prices were up 7.0% on a year in November 2025
    and 2.1% in November 2026. With fresh food counted, the rate went from 6.1% to 1.9%. (H74) In a BOJ survey, the typical person felt prices had risen about 10%. (H23)</p>
    <p class="cap">The two measures point different ways: the official food rate slowed over the year
    while the queue of planned hikes grew.</p>`,

  affects: ["fiscal/food-tax-cut", "household/real-wages", "fx/yen-level",
            "monetary/boj-rate", "political/approval"],

  commentary: `
    <h4>Two different measures</h4>
    <p>For every food item makers planned to price up in early 2026, about four are lined up for early
    2027. (H46) The big count comes from Teikoku Databank, a credit research firm. It asks 195 major food and
    drink makers which products they plan to price up, and adds them together. (H46) It counts
    products, not yen: it does not say how big each rise is. The official food rate is the average
    change across everything people buy as food. One is a queue of plans; the other is prices already
    on the shelf.</p>

    <h4>Why makers keep raising prices</h4>
    <p>The reasons are the same every round: raw materials, imported ingredients, energy, packaging,
    transport and labor. (H46) Several are bought abroad, so a weaker yen makes them dearer. Wheat is
    a clear case: the government buys wheat abroad and sells it on to millers, and that price rose 12%
    for October–March. (H04) Energy feeds into all of these: in November, the price of the crude oil
    Japan imported was a record in yen. (H72)</p>

    <h4>A habit that changed, partly</h4>
    <p>For decades a price rise in Japan was close to an apology. This autumn the restaurant chain
    Saizeriya added ¥20 to a dish with a statement blaming its own "lack of effort", and Uniqlo pulled
    back a rise on socks after a backlash. (H20) Food makers have moved further: they have raised
    prices every April and October since 2022. (H46) The other side: one economist
    quoted in the same report says shoppers still set the limit on prices, and that a real change in mindset could take
    three to four years. (H20)</p>

    <h4>Why so many now: the tax cut</h4>
    <p>The consumption tax (Japan's sales tax) on food drops from 8% to 1% for two years from April
    2027. (P28) A Meiji executive said consumers will not accept price hikes after April. So rises
    are pulled forward into the months before the cut; Teikoku Databank calls them "irregular". Kagome,
    for one, raises 409 products from February 1. (H46)</p>

    <h4>Why the official rate looks calmer</h4>
    <p>The biggest single reason is rice. It cost 37.1% more than a year earlier in November 2025, and
    33.1% less in November 2026. By our own rough sum, that is more than half of the slowdown in food without
    fresh food. Leave rice out too, and the rate eased from 5.4% in December 2025 to 3.5% in August, then stopped
    falling: it was 3.8% in November. (H74) Part of the gap is timing: announced rises reach the shelf, and the index, later. Part is what people notice. Food is what people buy
    most often, which is likely one reason felt prices run so far ahead of the official rate
    (a reading).</p>

    <h4>What the cut can and cannot do</h4>
    <p>The cut lowers the price at the till once, by seven points of tax, and comes with about ¥600
    billion a year in cash help for lower- and middle-income homes. (P28) It does not touch the costs
    above. One reading is that rising costs could use up that one step within about a
    year, since the early hikes take part of it before April. By a rough sum, that would still need food prices to rise
    about 5% a year after the cut, faster than now. The ruling party's policy chief called the early hikes "natural". (P17) In a December
    poll, 54.1% said the cut will not work against rising prices; 41.6% said it will. (P30)</p>

    <h4>Where it pushes next</h4>
    <p><b>Pay</b>: food costs about 31% more than in 2021, against about 16% for all prices (measured). (H74)
    That is likely a large part of why pay still feels weak (a reading). <b>The BOJ</b> (expected): from April the cut pulls the official price index down
    (H74), so inflation will look lower for a year while costs keep moving underneath. <b>The
    budget</b> (measured): the cut costs about ¥4 trillion a year in lost tax. (P28) <b>Politics</b>
    (a reading from one poll): if shoppers feel no relief, the cut may earn little credit.</p>

    <h4>What to watch</h4>
    <div class="marks">
    <p class="tighter"><b>Tighter if both happen</b><br>1. food inflation without fresh food goes back above 2.9% (H74)<br>
    2. makers announce more than 20,000 price rises for 2027 by the end of September (H08)</p>
    <p class="easier"><b>Easier if both happen</b><br>1. food inflation without fresh food falls below 2.1% (H74)<br>
    2. makers announce fewer than 20,000 by then (H08)</p>
    </div>
    <p class="cap">Our own cut-offs, not official ones. If only one happens, the picture is unclear. From April 2027 the tax cut lowers the official rate by itself, so that effect has to be left out.</p>
    <p>Also: the final count for March, which shows how hard makers push before the cut, and the October 2027
    round, usually announced in the summer. And the BOJ's surveys of how much prices feel higher, in January and
    after April. (H23)</p>`
};
