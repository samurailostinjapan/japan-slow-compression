PAGES["monetary/boj-etfs"] = {
  draft: true,
  sources: ["M32", "M33", "M59", "M67", "F29", "F47", "F75"],
  status_note: "The BOJ decided to sell its stock funds faster (about ¥860bn a year instead of ¥330bn), but those sales only start in January 2027, so nothing measured has moved yet (M32).",

  trend: `
    <p><b>Selling faster, and the money now has a job.</b> The Bank of Japan owns a large pile of
    stock funds left over from its years of easing. From January 2027 it sells them 2.6 times faster,
    and the government plans to use the gains to repay a new kind of bond.</p>`,

  data: `
    <img src="charts/monetary/boj-etfs-c1.svg" alt="BOJ planned stock-fund sales per year: ¥330bn until December 2026, ¥860bn from January 2027">
    <p class="cap">These funds (ETFs) hold shares in many companies; the BOJ bought them for years to support the
    economy.
    Planned sales per year, at the price the BOJ paid. BOJ decision of October 30, 2026 (M32, M33).</p>
    <p><b>In plain terms:</b> from January the BOJ sells its stock funds about two and a half times as
    fast as before, and the government has already promised what the extra money will repay. (M32, F29)</p>
    <p><b>The pace:</b> about ¥330bn a year until now, about ¥860bn a year from January 2027,
    counted at the price the BOJ originally paid. (M32, M33)</p>
    <p><b>The gain:</b> a press report on the BOJ's half-year accounts put the funds at about ¥76T more
    than the BOJ paid at end-September 2026, a record; not checked against the BOJ's own report. (M59)</p>
    <p><b>The income:</b> in the year to March 2026 the funds paid the BOJ about ¥1.6T in dividends. (M67)</p>
    <p class="cap">A caution: the gain is large today, but it rises and falls with the stock market.</p>`,

  affects: ["fiscal/debt", "fiscal/budget", "monetary/boj-rate", "monetary/boj-bond-holdings"],

  commentary: `
    <h4>What these funds are</h4>
    <p>An ETF (exchange-traded fund) is a fund that holds a basket of company shares, so buying one is
    like buying a small slice of the whole stock market. During its long years of easing, the BOJ bought
    them to support share prices. Shares have since risen a lot, so the pile is now worth far more than
    the BOJ paid (a press report puts the gain at a record). (M59) From January the BOJ, which owns a big
    slice of the stock market through these funds, sells them about two and a half times faster, with the
    money already promised to repay new government borrowing. (M32, F29)</p>

    <h4>The new pace</h4>
    <p>On October 30 the BOJ decided to sell about ¥860bn a year from January 2027, up from about ¥330bn.
    Those amounts are counted at the original purchase price, not today's higher value. (M32) The BOJ says
    it sells without regard to the government's finances. (M33)</p>

    <h4>Where the money goes</h4>
    <p>A week after the decision, Prime Minister Takaichi told parliament the sale proceeds would repay
    bonds issued for economic-security spending (making the country less dependent on others for key
    goods and technology). (M33) The government's draft budget policy for the year from April 2027 made
    it official. These "bridge bonds" are borrowing that covers the gap until the money arrives. They sit
    in a separate account, to be repaid with the BOJ's extra fund gains, and are left out of the main
    debt and budget-balance measures. The policy is the first official document to tie a BOJ asset to a
    budget line. (F29)</p>
    <p>One reading of the FY2027 plan: the first year's money looks spent, not saved. Bridge bonds of ¥1.9T and a transfer
    of about ¥1T together pay for ¥2.9T of projects, and no repayment date is given. (F75)</p>
    <p>It is not the only such arrangement. The food-tax cut, about ¥10T over two years, is to be paid from
    the surplus of the government's foreign-currency account. (F47) One reading: the government is looking
    for money that does not show up as new borrowing. The other side, in the same budget policy:
    the bridge bonds are kept separate, with a named way to repay them, and the main debt target still
    stands. (F29)</p>

    <h4>The second job: covering the BOJ's own gap</h4>
    <p>The funds also pay dividends, and those support the BOJ's own books. Banks keep deposits at
    the BOJ, and the BOJ pays them interest. In the year to March 2026 that interest (¥2.710T) was larger
    than what the BOJ's bonds earned (¥2.518T). Fund dividends of ¥1.634T filled the gap, and the BOJ
    still paid ¥1.83T into the national budget. (M67)</p>
    <p>Every rate hike raises the interest the BOJ pays banks. Selling the funds shrinks the dividends
    that cover it. So the same asset has two jobs: repay new bonds, and cushion the
    BOJ as rates rise. For now the sales are small next to the whole pile, so rate rises are the bigger strain (a reading). (M67, M32)</p>

    <h4>The gains move with the market</h4>
    <p>The same press report put the BOJ's bonds at a record paper loss of about ¥55T. (M59) If both
    figures are right, the fund gain is the bigger of the two. Neither figure has been checked here
    against the BOJ's own report, and a paper loss on bonds held to repayment is not cash lost. The
    firmer point comes from the BOJ's own published accounts: fund dividends are what covered its
    interest gap last year. (M67)</p>
    <p>And the gain depends on shares. The Nikkei stock index fell more than 5% in one day in early
    November. (M33) If shares fall, the repayment money shrinks just when tax revenue tends to weaken.</p>

    <h4>Where it pushes next</h4>
    <p><b>Government debt and the budget</b> (a reading): if the gains fall short, the bridge bonds would
    likely need other money or be rolled over like ordinary debt. <b>The BOJ's rate path</b> (a reading):
    once a budget line leans on BOJ decisions, changing those decisions has a budget cost. <b>The BOJ's
    payments to the budget</b> (measured, in the BOJ's own accounts): less dividend income and higher
    interest paid both mean less left over for the state. (M67)</p>

    <h4>What to watch</h4>
    <p>The government's bond plan has settled one question: the bridge bonds, ¥1.9T in FY2027, are listed
    outside the ¥39.5T of new bonds. (F75) Next come the BOJ's accounts for the year to March 2027, likely in late May, for the gap between
    interest paid and earned. (M67)</p>`
};
