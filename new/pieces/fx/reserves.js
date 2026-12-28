PAGES["fx/reserves"] = {
  draft: true,
  sources: ["M11", "M38", "M39", "M80", "F47", "F49", "M81", "M35"],
  status_note: "Reserves fell a record $79.6 billion in August and have not come back, sitting at $1,168.5 billion at end-November with only $151.6 billion of ready cash, about one and a half July-sized defenses (M11, M38, M39).",

  trend: `
    <p><b>A big pile, a small wallet.</b> Japan holds about $1.17 trillion in reserves, but only about
    $150 billion is cash ready to spend; most of the rest is US government bonds. The summer defense took
    a record bite, and the total has not come back.</p>`,

  data: `
    <img src="charts/fx/reserves-c1.svg" alt="Japan's reserves fell sharply in August 2026 and stayed lower">
    <p class="cap">Reserves are the dollars and other foreign assets Japan keeps. It sells some when it buys yen.
    Official reserves, billion US dollars, month-end 2026. End-July and end-September are
    worked back from reported monthly changes. MOF (M11, M38).</p>
    <p><b>The ready cash:</b> only about one dollar in eight of the pile is cash ready to spend, about
    $152 billion. That covers about one and a half defenses the size of July's. (M38, M39)</p>
    <p><b>The drop:</b> reserves fell $79.6 billion in August, the biggest monthly fall ever, to
    $1.208 trillion. Part of any change is price moves, not spending. (M11)</p>
    <p><b>Since then:</b> $1,168.5 billion at end-November. The cash part, money on deposit in banks,
    was $151.6 billion. (M38)</p>
    <p class="cap">Yen figures blur it: counted in yen, reserves fell about ¥24 trillion from July to
    September, but one reading is that about ¥7 trillion of that is only the yen getting stronger, which
    makes dollars worth fewer yen. (M80)</p>`,

  affects: ["fx/intervention", "fx/yen-level", "fx/us-pressure", "fiscal/food-tax-cut", "fiscal/budget"],

  commentary: `
    <h4>What the reserves are made of</h4>
    <p>"Reserves" are the foreign money the government keeps for emergencies, mostly in dollars. They sit
    in the Ministry of Finance's (MOF) foreign-exchange fund, a separate government account. Much of this
    money was bought long ago, when Japan sold yen to stop it getting too strong. (F47) Now the same pile
    is used the other way: selling dollars to hold the yen up.</p>
    <p>The pile has layers, and only about one dollar in eight is cash that can be spent at once. (M38) Of the $1,168.5 billion at end-November, about $831 billion was securities,
    mostly US government bonds, and about $152 billion was deposits: cash in the bank. (M38)</p>

    <h4>The August drop</h4>
    <p>In August, reserves fell $79.6 billion, the largest monthly fall ever. (M11) It came right after the
    summer round, when Japan spent about $96.5 billion buying yen. (M39) The two do not match one for one,
    because reserves also move with prices: when bond prices or other currencies move, the dollar value of
    the pile changes even if nothing is spent. (M11)</p>

    <h4>Why the cash part matters most</h4>
    <p>Deposits are what MOF can use quickly, and they cover about one and a half rounds the size of
    July's. (M39, M38) They have stayed between about $150 and $155 billion since September, and the ministry's own monthly reports show no
    yen-buying from August 27 to November 26. (M38, M35) Beyond that cash, MOF must sell US government bonds, which
    touches the US bond market, or borrow dollars against them, which costs interest. (M38, F49)</p>

    <h4>Did Japan sell US bonds?</h4>
    <p>US figures show Japan's holdings of US government bonds dipped from about $1,115 billion in June to
    $1,063 billion in September, then rose to $1,094 billion in October. They cover all Japanese holders,
    not just MOF, so the dip does not prove MOF sold. (M38) So far there is no clear sign of a defense paid
    for by selling bonds.</p>

    <h4>The other side</h4>
    <p>Running out of cash would not force a rushed sale of bonds (a reading). The US has pointed Japan to a Federal Reserve
    facility that lends dollars against US bonds, so the bonds need not be sold, though the interest
    would shrink the fund's income. (F49) And by the US Treasury's own rules, a yen-buying defense breaks
    none of its currency tests. (M81)</p>

    <h4>A second job for the same fund</h4>
    <p>The fund earns a yearly surplus, mostly interest on its bonds: about ¥5 trillion in the year to
    March 2026. MOF normally keeps back 30% as a cushion against a stronger yen, which would shrink the
    yen value of the dollar assets. (F49)</p>
    <p>Now the government plans to send all of the surplus to the budget for two to three years, to help
    pay for the food-tax cut. (F47) Only the kept-back slice is new money, about ¥1 trillion a year. (F49)
    This suggests the plan leans on the yen staying weak: the cushion is still below MOF's own target, and
    JRI, a research institute, expects the surplus to shrink from 2027. (F49)</p>

    <h4>Where it pushes next</h4>
    <p class="cap"><i>Measured</i> = already seen in the data. <i>A reading</i> = a likely path, not yet seen.</p>
    <p><b>The budget</b> <i>(a reading)</i>. Each round of selling dollars leaves fewer assets earning
    interest, which lowers the surplus the food-tax cut now leans on. (F49) See the food-tax cut page.</p>
    <p><b>The US</b> <i>(a reading)</i>. If the cash runs low, the next defense needs US bonds, which
    brings Washington in. See the US pressure page.</p>

    <h4>What to watch</h4>
    <p>The deposits line in MOF's monthly release, early each month: a sharp fall there means spending. A
    sharp fall in bond holdings instead would be the first defense paid for by selling US bonds. The US
    data on Japan's holdings is next due on January 19, 2027. (M38)</p>`
};
