PAGES["corporate/zombie-firms"] = {
  draft: true,
  sources: ["H18", "H69", "H76", "H57", "H71", "H38", "M85", "H56"],
  status_note: "The only zombie count (down to about 210,000) covers FY2024, before the window, and in 2026 borrowing got costlier (existing loans 1.154% → 1.583%, Sep 2025 → Sep 2026) while signs of distress eased, with COVID-loan failures down 28.9% and banks' willingness to lend unchanged (H18, H38, H69, H71).",

  trend: `
    <p><b>Fewer zombie firms, but the count comes from before the big rate rises.</b>
    The number fell two years running, to about 210,000. Under it sits a pile of COVID-era
    loans that are being pushed forward.</p>`,

  data: `
    <img src="charts/corporate/zombie-firms-c1.svg" alt="Zombie firms: about 267,000 in FY2022, about 240,000 in FY2023, about 210,000 in FY2024">
    <p class="cap">A zombie firm has not earned enough to cover its interest for three years in a row.
    Estimated zombie firms, thousands. FY = Japan's fiscal year, April to March.
    Teikoku Databank (H18). FY2023 is read from TDB's chart.</p>
    <p><b>The count:</b> about 267,000 at the peak in FY2022, about 210,000 in FY2024, or one firm in seven. (H18)</p>
    <p><b>The weakest core:</b> about 36,000 firms lose money, carry heavy debt and owe more than
    they own, all at once. (H18)</p>
    <p><b>The COVID loans:</b> about ¥10.7T still under public guarantee at the end of March 2026,
    about half the 2021 peak. (H76)</p>
    <p class="cap">The count fell, but on numbers from before most rate rises,
    and part of the calm is loans pushed forward.</p>`,

  affects: ["corporate/bankruptcies", "monetary/boj-rate", "fiscal/budget",
            "corporate/labor-shortage", "household/real-wages", "political/approval"],

  commentary: `
    <h4>What a "zombie" is</h4>
    <p>A zombie firm is one at least ten years old whose business profit has not covered its interest
    bill for three years in a row. Think of a shop whose yearly interest bill is bigger than what the
    business earns: it survives only by borrowing more or living off savings. Teikoku Databank (TDB) checked about
    119,000 firms and scaled the result up to all of Japan, so the totals are estimates. (H18)</p>

    <h4>Why the number fell</h4>
    <p>The share peaked at 18.2% in FY2022 and fell to 14.3% by FY2024. TDB credits recovery, tourist
    spending and firms finally raising prices. Part of the fall is simply weak firms leaving: in 2024,
    9,901 went bankrupt and about 69,000 closed on their own. (H18) All of this is from before most of the
    BOJ's rate rises.</p>

    <h4>Where they are</h4>
    <p>Small firms are far more likely to be zombies. About one in five firms with five staff or fewer is a zombie,
    against under one in fifty among firms with over 1,000. Retail and trucking are the worst
    industries. Tohoku is the worst region, which TDB links to support lending after the 2011
    earthquake. (H18)</p>

    <h4>Why rates matter so much here</h4>
    <p>The zombie test is arithmetic, so a rate rise can push a firm over the line without anything else
    in its business changing. Many small firms have had thin
    cover for twenty years: at the midpoint of one survey, profit was no more than the interest bill. (H69) That is a different test from
    the zombie count, which needs three bad years in a row. TDB estimates that each 0.25-point rise adds about ¥460k a year in interest
    per firm (about ¥38,000 a month) and pushes about 2,700 firms into loss. (H38) The BOJ's December 18 rise
    took the policy rate to 1.5% from December 21. (M85)</p>

    <h4>The loans pushed forward</h4>
    <p>During COVID, banks lent firms money with no interest and no repayment for the first years,
    called "zero-zero" loans, backed by a public guarantee. About a quarter is paid off and about 40%
    is being repaid. (H76) But many loans are being stretched. Banks said yes to 98.6% of small firms'
    requests to change loan terms. (H57) The government's own small-business agency says that,
    counting loans simply replaced by a new loan of the same size, real term changes are near 15%, not
    the official 8%. (H76)</p>

    <h4>The other side</h4>
    <p>So far the strain shows as cost, not as cut-off credit. The Tankan is the BOJ's big quarterly survey
    of business conditions. In December, small firms said borrowing rates were rising, but they saw banks'
    willingness to lend and their own cash position as unchanged. (H71) Failures tied to COVID loans fell
    28.9% in January–November, and firms overall are far sturdier than in 1990: equity was about 19% of
    assets then, about 42% now. (H69) One reading is that the stress sits with the weakest firms rather
    than the average one.</p>

    <h4>Where it pushes next</h4>
    <p><b>Bankruptcies</b> (a reading). The 36,000 weakest firms are the likeliest to fail next: about three and a half years of failures at the 2025 pace. (H18) <b>The budget</b> (measured
    mechanism, size unknown). When a guaranteed loan fails, public money pays the bank. <b>Bank
    repayments around 2030–31</b> (a reading). Regional banks' fixed-rate pandemic loans, roughly ¥8–10T,
    mostly come due then and will be rolled at higher rates. (H56) <b>Local pay</b> (a reading). Zombies
    are mostly tiny local employers that cannot easily pay more.</p>

    <h4>What to watch</h4>
    <p>TDB's next zombie count, about January 2027, the first with higher rates in it. Also whether small
    firms in the March Tankan start to say banks are less willing to lend: that would mean loans are harder
    to get as well as costlier.</p>`
};
