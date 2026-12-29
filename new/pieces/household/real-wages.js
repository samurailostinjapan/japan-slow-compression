PAGES["household/real-wages"] = {
  draft: true,
  sources: ["H82", "H44", "H24", "H58", "H23", "D09", "M36", "M56"],
  status_note: "Real wages went from −1.3% for 2025 (H44) to ten straight rises in 2026, though the October gain slowed to +0.9% from +2.2% in September (H24, H58).",

  story: `
    <p>Take a full-time worker in 1997 and one today. <b>Today's paycheck buys about 6% less.</b> At today's prices, that is about ¥30,000 a month.</p>
    <img src="charts/household/real-wages-c1.svg" alt="What pay can buy, 1990 to 2025: the full-time line is about 6% lower than in 1997, and the line for all workers fell further">
    <p class="cap">Follow the blue line: full-time workers. The grey line is everyone, and it fell further because more people now work part-time.</p>
    <p>Part of the reason is that people work fewer hours. Hour for hour, pay buys about what it did back then. So after almost 30 years, an hour of work buys no more than it used to.</p>
    <p>This year, pay finally started to rise faster than prices, ten months in a row. But that has won back only about a third of what the four years before took away.</p>
    <p class="turn">So it doesn't feel like a raise. It feels like catching up.</p>
    <p>People also feel prices more than the official number shows. In an October survey, the typical person said prices were up about 10% on the year. The official figure was about 2%.</p>
    <h3>Where it pushes next</h3>
    <p>When people don't feel better off, they hold back. Spending has been soft this year, even with pay rising.</p>
    <h3>The other side</h3>
    <p>In 2024 and 2025, full-time pay before prices had its two biggest yearly rises since the count began in 1994. If prices calm down, more of that turns into a real raise.</p>`,

  trend: `
    <p><b>Almost 30 years without a real raise, up a little this year.</b> A full-time worker's monthly pay
    buys about 6% less than in 1997. Working hours fell about 6% too, so an hour's pay buys about the same as it did then.
    Across all workers the monthly fall since the 1996 peak is bigger, about 16–18%, because more people work part-time. Through 2026 real pay has risen for ten months in a row,
    but that has won back only about a third of what 2022–2025 took away.</p>`,

  data: `
    <p><b>In yen:</b> full-time pay now averages about ¥466,000 a month, bonuses included. To buy what
    1997 pay bought, it would need to be roughly ¥30,000 a month higher. (H82)</p>
    <img src="charts/household/real-wages-c1.svg" alt="Real wages every year 1990-2025: full-time workers about 103.6 in 1997, a high near 105.6 in 2005-06, about 97 in 2025; all workers 116.5 in 1996 falling to about 96-98 in 2025">
    <p class="cap">Real wages show what a paycheck can buy once price rises are taken out.
    Real wage index (pay after prices), 2020 = 100, every year. MHLW Monthly Labour
    Survey, firms with five or more workers. Both lines are set to 100 in 2020, so compare how each line
    moves, not their heights. The full-time line is our own calculation from MHLW's full-time pay index
    and the price index MHLW uses; MHLW does not publish it. A 2024 survey update shifted the level, so
    2024–25 are carried forward by MHLW's official yearly changes. (H82)</p>
    <p><b>Like for like:</b> full-time real pay was 103.6 in 1997 and about 97 in 2025, about 6% lower.
    It moved sideways until 2013; most of the fall came in two price jumps, 2014 and 2022–2025. (H82)</p>
    <p><b>Hours:</b> full-time hours fell about 6% from 1997 to 2025, and hours across all workers about 15%
    from 1996. So most of the fall in monthly pay is shorter hours, not lower pay per hour. (H82, calculated)</p>
    <p><b>All workers:</b> 116.5 in 1996, about 96 in 2025 on the chart. MHLW's own published figure is
    98.0; the chart is lower because it carries only the yearly changes across a 2024 survey update. Either way, about
    16–18% lower.
    That bigger fall includes more part-time jobs and fewer hours. Year by year, the drops in 1998,
    2009 and 2014 stand out. (H82, H44)</p>
    <p><b>Right now:</b> September 2026 +2.2%, October +0.9%, the slowest since January. (H24, H58)</p>`,

  affects: ["household/food-prices", "demographic/marriage", "demographic/births",
            "monetary/boj-rate", "household/mortgages", "political/approval"],

  commentary: `
    <h4>What a month's pay buys</h4>
    <p>"Real wages" is pay after prices: what a month's pay actually buys. For a full-time worker today
    that is about 6% less than in 1997, roughly ¥30,000 a month at today's prices. (H82) The survey
    covers firms with five or more workers, all industries, and counts everything paid: base pay,
    overtime and bonuses, before tax. Its headline is an average across full-time and part-time workers
    together, which matters when reading the long fall. (H44)</p>

    <h4>Why 1996 is the top</h4>
    <p>The all-worker peak, 116.5, came just before Japan's banking crisis of 1997–98. After that, firms
    protected jobs but stopped raising pay, and they hired more part-time workers instead of full-time
    ones. The part-time share was 14.4% in 1993 and doubled to about 30% by 2015. (H44)</p>

    <h4>First the job mix, then prices</h4>
    <p>The first fall, 1997 to about 2013, was mostly about <i>who</i> was working. Full-time pay after
    prices moved sideways, even edging up to a high around 2005–06. The drop in the average came from
    more part-time jobs and fewer hours. Prices barely moved, so the average full-time paycheck held its value. (H82)
    The average hides a lot: these were years of bank failures, job cuts and a hiring freeze that kept many young people out
    of full-time work (background, not measured here).</p>
    <p>The second fall has a different cause: prices. Full-time real pay fell in 2014, when prices rose 3.3%, partly from a
    consumption-tax rise, and again in 2022–2025. The part-time share has been flat at
    about 31% since 2015, so this time the job mix is not the reason. Pay rose but prices rose faster,
    and about 5% of buying power went in four years. This is the fall people can feel at the checkout. Shorter hours
    worked underneath all of this, slowly, the whole time.
    (H82, H44, H24)</p>

    <h4>Why the 2026 rise doesn't feel like a rise</h4>
    <p>The headline numbers are good: in September, total pay was up 4.6% and real wages up 2.2%, the ninth rise
    in a row. (H24) But people do not feel prices the way the index measures them. In the Bank of
    Japan's (BOJ) October survey, the typical person said prices felt about 10% higher than a year
    ago, while the official rate was 2.1%. Asked whether daily living had got easier or harder, the
    balance came out at −49.9: far more said harder. (H23)</p>
    <p>Part of the gap is what people buy most often: food above all.
    And part of the 2026 gain is borrowed: energy subsidies held down measured prices, which made real
    wages look better. The rise was already slowing by October. (H58)</p>

    <h4>Pay up, spending soft</h4>
    <p>The household spending survey has shown spending after prices lower than a year earlier for 11
    months in a row, October −1.4%. (H58) That survey is noisy: it follows a small sample of households,
    so single months swing a lot. The broader measure in GDP, household consumption, slipped only 0.2%
    in the third quarter. (H58) So spending looks soft rather than falling hard. One reading: people
    are not yet sure the pay rise will last, or they are rebuilding what the last four years took.</p>

    <h4>The other side</h4>
    <p>People work less than they did. Per hour, real pay is about where it was in the late 1990s, so part of the smaller
    paycheck is extra free time (calculated). (H82) Not all of it was chosen, though, and an hour's work that buys no more after
    almost 30 years is its own problem (a reading).</p>
    <p>Full-time pay before prices rose 3.2% in 2024 and 2.9% in 2025, the two biggest yearly rises
    since this series starts in 1994 (measured). (H82) If prices calm, more of that rise turns into real
    gains (a reading).</p>

    <h4>Where it pushes next</h4>
    <p><b>Families</b> <i>(a reading)</i>. In an insurer's online survey of
    parents with children up to age 6, 79.3% said rising prices make raising a child a burden. Among those with one child, the
    share who want a second fell from 33.3% in 2025 to 28.2% in 2026. (D09) Pay that
    doesn't feel like enough may show up first in family plans that don't happen.</p>
    <p><b>The BOJ</b> <i>(measured)</i>. Governor Ueda has said wages and prices should rise "moderately
    together", and named the 2027 spring wage talks, when big firms and unions set the year's raises, as
    a key factor for policy. (M36) Forecasters expect those talks to land near 5.00% again, a fourth year
    around 5%. (M56) Strong pay deals give the BOJ room to raise rates, and higher rates reach
    mortgages.</p>

    <h4>What to watch</h4>
    <div class="marks">
    <p class="tighter"><b>Tighter if both happen</b><br>1. real wages fall three months in a row<br>
    2. the spring 2027 pay deal at big firms comes in under 5% (M56)</p>
    <p class="easier"><b>Easier if both happen</b><br>1. real wages keep rising after the energy support ends<br>
    2. the spring deal comes in at 5% or more (M56)</p>
    </div>
    <p class="cap">Our own cut-offs, not official ones. The first count of the spring deals is due in mid-March 2027.</p>
    <p>Also: whether spending turns up, in GDP as well as in the household survey. (H58)</p>`
};
