PAGES["monetary/boj-bond-holdings"] = {
  draft: true,
  sources: ["M94", "M90", "M65", "M84", "M50", "M49", "M48", "M59", "M67", "M82", "F24"],
  status_note: "The BOJ's share of Japan's longer government bonds fell every quarter, from 49.0% at end-2025 to 45.2% in September 2026, and the 10-year yield rose from 2.07% to 2.73% (M94, M90).",

  trend: `
    <p><b>Shrinking slowly, and the shrinking slows from April 2027.</b> The Bank of Japan owned
    more than half of Japan's government bonds in mid-2024 and about 45% by September 2026.
    It is not selling; it is buying less, so other owners have to take up the bonds it no longer buys.</p>`,

  data: `
    <img src="charts/monetary/boj-bond-holdings-c1.svg" alt="BOJ and bank shares of Japanese government bonds, every quarter from March 2013 to September 2026: the BOJ from 11.6% to a 53.9% peak in September 2023, then down to 45.2%; banks from 40.2% to about 10%, now 15.0%">
    <p class="cap">Share of government bonds held by the BOJ (blue line) and by Japanese banks (grey), short-term
    bills left out, at market prices, every quarter from March 2013 to September 2026. March 2013 is just
    before the BOJ's mass bond buying began in April 2013. Because these are market prices, falling bond
    prices also move the shares, not just buying and selling. September 2026 is a first estimate.
    BOJ Flow of Funds (M94).</p>
    <p><b>In plain terms:</b> of every hundred yen of Japan's longer government bonds, the BOJ owns about
    45, down from more than half in 2023–24. (M84, M65)</p>
    <p><b>The long view:</b> the BOJ held 11.55% in March 2013 and peaked at 53.86% in September 2023.
    Banks went the other way: 40.17% in 2013, a low of 10.22% in June 2023, 15.02% now. (M94)</p>
    <p><b>The share:</b> about 53% in June 2024, 47% in June 2026 and 45% in September 2026.
    That last figure is about ¥449T of bonds. (M65, M84)</p>
    <p><b>Two ways to count, one source.</b> Japan also sells short-term bills that mature within a year.
    Foreigners hold many of them and the BOJ holds few. So with bills counted, the BOJ's share is lower
    (41.2% in June 2026) and foreigners' share is higher (about 13%). Leave the bills out and it is
    46.7% for the BOJ and about 8% for foreigners. This page uses the count without bills, because
    the BOJ's buying plan is about longer bonds. (M65, M84)</p>
    <p><b>The plan:</b> monthly buying falls to ¥2.1T in January–March 2027, then stays at about ¥2T.
    The BOJ expects to hold about ¥350–370T by March 2030. (M50)</p>
    <p class="cap">Not a straight line: foreigners' share slipped in the third quarter, though they bought a record amount over the year to
    December 5. (M82) Market prices also move the shares, not just buying and selling.</p>`,

  affects: ["jgb/bond-yields", "jgb/foreign-buyers", "jgb/auctions", "fiscal/interest-cost",
            "fiscal/debt", "monetary/boj-rate"],

  commentary: `
    <h4>Who owns the state's bonds</h4>
    <p>A government bond is a loan to the state that pays interest and is repaid on a set date. Every
    three months the BOJ's "Flow of Funds" table shows who owns them. After years of buying to hold
    interest rates down, the BOJ owned more than half of all longer bonds in mid-2024. (M65) It now owns
    a little under half, and that share is shrinking slowly. (M84)</p>

    <h4>Why the share is falling</h4>
    <p>The BOJ is not selling. Bonds it already owns keep maturing, and it replaces fewer of them each
    month, so the pile shrinks on its own. In June the BOJ decided to stop cutting its buying after
    March 2027. Its reasons were about the market: trading works better now, and banks and savers
    need time to take on more bonds. The vote
    was 7–1; board member Tamura wanted the cuts to continue, saying long-term rates should be left
    to the market. (M50)</p>

    <h4>Who takes the bonds instead</h4>
    <p>Every bond the BOJ does not buy needs another owner. Between June and September 2026, Japanese
    holders took them: banks' share rose from about 14.4% to 15.0%, and public pension funds and
    households also held more. Foreigners' share slipped a little. (M84) One reading is that the
    hand-off has gone smoothly so far, without buyers staying away.</p>
    <p>Foreign buying was strong over the year. Foreigners bought a net ¥17.3T of longer bonds in the year to December
    5, the most since the Finance Ministry's data began in 2005. (M82) They own a small share, but it is
    buyers like these, the ones deciding whether to take the next bond, who set the price.</p>

    <h4>Why the price matters more than the share</h4>
    <p>The BOJ bought without asking for a higher interest rate. Other buyers do ask. The ten-year
    yield (the interest rate the market demands on a ten-year bond) closed at a high of 3.111% on October 7
    and at 2.733% on December 18 (M90). Foreign buyers say they still avoid the longest bonds, where the rate can move
    a quarter of a percentage point in a single day. (M82) The government has already cut how many of
    those very long bonds it sells, by about a third over two years, to ease that end. (F24)</p>

    <h4>The paper loss</h4>
    <p>When rates rise, older bonds lose value on paper. At end-September the BOJ's bonds were worth ¥55T
    less than it paid for them, a record, according to a press report on its half-year accounts. That
    figure has not been checked here against the BOJ's own report. (M59) The BOJ holds bonds until they
    are repaid, so a paper loss is not cash lost. The cost that does show in cash is in the BOJ's own
    accounts: in the year to March 2026 it paid banks more interest than its bonds earned. (M67)</p>

    <h4>What the government has asked</h4>
    <p>The BOJ's own published minutes show that at the June meeting the government's representatives
    asked it to respond flexibly on bond buying if needed. Similar requests were made at meetings in 2024
    and 2025, so the request itself is not new. Several board members stressed the June decision was not
    made for the government's finances. (M50) Separately, a press report based on unnamed sources says
    the Prime Minister asked Governor Ueda in May to buy bonds if long-term rates rose; the BOJ denies
    any link, and the report has not been confirmed. (M49) In November Ueda set a limit in parliament:
    emergency buying is only for a market that stops working. (M48)</p>

    <h4>Where it pushes next</h4>
    <p><b>Bond yields</b> (mechanical): with the BOJ buying less, banks, pensions and foreigners set the
    price. <b>The government's interest bill</b> (mechanical, but slow): higher yields reach the budget
    only as old bonds are replaced with new ones. <b>A conflict of aims</b> (a reading, resting on the
    government's standing requests and the BOJ's own words on emergency buying, not on any single
    report): if yields jump, the government may want the BOJ to buy again just as the BOJ is raising
    rates against inflation. (M50, M48) <b>Pointing the other way</b> (a reading): one forecaster expects
    Japanese life insurers and banks to come back to bonds in 2027, which would ease the hand-off.
    (M82)</p>

    <h4>What to watch</h4>
    <p>The next Flow of Funds table, around March 2027, will show whether Japanese owners keep filling
    the gap. The other test is whether "only if the market stops working" holds the next time yields
    jump.</p>`
};
