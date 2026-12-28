PAGES["jgb/foreign-buyers"] = {
  draft: true,
  sources: ["M94", "M65", "M84", "M77", "M82", "M80"],
  status_note: "Investors abroad bought a record net ¥17.3 trillion of long-term bonds in the year to Dec 5 (M82), but their share of longer bonds barely moved over the year, 7.38% to 7.53%, after falling back from 7.92% in March (M94).",

  trend: `
    <p><b>A small slice of the bonds, a big slice of the trading.</b> Investors abroad own about 7.5% of
    Japan's longer-term government bonds, up from about 5% two years ago. (M84, M65) But they do nearly
    half of the everyday trading and almost three-quarters of the futures trading, (M65) and the people who trade most tend to set the price.</p>`,

  data: `
    <img src="charts/jgb/foreign-buyers-c1.svg" alt="Overseas share of Japanese government bonds, every quarter from March 2013 to September 2026: longer bonds from 4.4% to 7.5%, near the top of the range; with short bills counted, 12.3%, below the 2021 peak">
    <p class="cap">Overseas share of Japanese government bonds (JGBs), at market value, every quarter
    from March 2013 to September 2026. Longer bonds (JGBs and related FILP bonds, short bills left
    out), the count this page uses, is the blue line. Grey: the same with short bills counted. September 2026 is a first
    estimate and may be revised. BOJ Flow of Funds (M94).</p>
    <p><b>In plain terms:</b> investors abroad own about one in thirteen of the state's longer bonds, but
    do nearly half of the everyday trading in them. (M84, M65)</p>
    <p><b>The long view:</b> on the count without bills, 4.44% in March 2013, a low of 3.72% in 2014, a
    high of 7.92% in March 2026, 7.53% in September 2026. With bills counted the share is higher, 12.28%
    in September 2026, but below its 14.08% peak of December 2021. (M94)</p>
    <p><b>Holdings:</b> 5.24% in June 2024 → 7.53% in September 2026, about ¥75 trillion. (M65, M84)</p>
    <p><b>Buying:</b> a record net ¥17.3 trillion of long-term bonds in the year to December 5, the
    most in MOF data back to 2005. (M82)</p>
    <p><b>Trading:</b> in late 2025, investors abroad did 47.2% of everyday bond trading and 72.7% of
    trading in bond futures. (M65)</p>
    <p class="cap">There was record buying, yet the holding share dipped in the latest quarter.
    That quarter ends before most of the October–December buying. (M84, M82)</p>`,

  affects: ["jgb/bond-yields", "jgb/auctions", "fiscal/interest-cost", "fiscal/budget",
            "monetary/boj-bond-holdings", "fx/yen-level"],

  commentary: `
    <h4>How the share is counted</h4>
    <p>The share is the part of Japan's longer-term government bonds held by investors abroad. It comes
    from the BOJ's "Flow of Funds", a quarterly count of who owns what, at market value, so price moves
    are mixed in. (M65, M84) It leaves out Treasury bills, short loans to the government that are repaid
    within a year. Count those too and the picture shifts: foreigners about 12% and the BOJ about 41% in
    September, against 7.5% and 45% without bills. Both are right; they measure different things. Much of
    the foreign bill money is short-term and moves fast. (M84, M65)</p>
    <p>Foreigners hold only about one in thirteen of the longer bonds, yet they do close to half the
    day-to-day trading, so they often set the price. (M84, M65)</p>

    <h4>Two years of rising</h4>
    <p>From June 2024 to June 2026 the foreign share rose from 5.24% to 7.91%. Over the same two years
    the BOJ's share fell from 53.22% to 46.70%, as it bought fewer bonds. At home, Japanese banks' share
    rose the most. So as the BOJ stepped back, banks and foreigners filled most of the space. (M65,
    M84)</p>

    <h4>The latest quarter dipped</h4>
    <p>At the end of September the foreign share was 7.53%, and the BOJ fell again, to 45.19%. This time
    Japanese banks, public pensions and households took up the gap. (M84) MOF's own count shows foreign
    holdings of government debt fell ¥12.6 trillion in the quarter, mostly in short bills. (M80) This is
    one quarter only, and it ends before most of the autumn buying. (M84)</p>

    <h4>Record buying over the year</h4>
    <p>Foreigners bought a net ¥17.3 trillion of long-term bonds in the year to December 5, with a
    10-week buying streak. (M82) A Reuters news analysis gives a bigger figure, ¥30 trillion over 12 months,
    and calls them "by far the largest net buyers". (M77) The two use different data and different bond
    ranges, so they don't match. Both point the same way.</p>

    <h4>Small holdings, big trading</h4>
    <p>In late 2025, investors abroad did 47.2% of everyday bond trading and 72.7% of trading in bond
    futures (contracts to buy or sell bonds later at a set price). (M65) A decade ago, Japanese banks,
    insurers and pensions kept the market steady. (M77) MOF now holds over 200 meetings a year with
    foreign investors, about three times as many as when rates were below zero. (M77)</p>

    <h4>Why they are coming, and what holds them back</h4>
    <p>The reasons given are higher yields, a BOJ that is stepping back, and debt that is falling compared to the economy in Japan while it worsens in the US, France and the UK. One bank
    analyst said investors trust the fiscal discipline message "for now". (M77) Others are cautious. The
    10-year pays about half the US rate. (M77) European buyers who protect themselves against currency
    swings gain about 1.4–1.5 points, and that shrinks if the BOJ raises rates faster than others. Some
    avoid bonds of 20 years or longer. (M82)</p>

    <h4>What pushes the other way</h4>
    <p>Most of the debt is still held at home: the BOJ alone holds about 45%, Japanese banks about 15%.
    (M84) And some investors expect Japanese insurers and banks to return to buying in 2027, which would
    reduce how much the government leans on buyers abroad. (M82)</p>

    <h4>Where it pushes next</h4>
    <p><b>Bond yields and auctions (MOF's own view).</b> Money from abroad can leave more easily than
    money at home. MOF itself says more foreign holding means being more conscious of how markets view
    its fiscal management. (M65)</p>
    <p><b>The budget (a reading).</b> Foreigners don't need a majority to matter. Because they hold
    enough and trade the most, a day of bad news can swing the market more than in past decades. When
    borrowing needs grow, the buyer the government needs can ask for a higher return.</p>
    <p><b>The yen (a reading).</b> Foreign buyers weigh currency swings and the cost of protecting
    against them before they buy, so the yen and bond demand now move together more. (M82)</p>

    <h4>What to watch</h4>
    <p>Whether yields fall all the way back after a bad day, or stay a little higher each time.
    Then the December foreign share, due around March 2027. (M84) And whether Japanese insurers and banks return to buying in 2027. (M82)</p>`
};
