PAGES["corporate/productivity"] = {
  draft: true,
  status_as_of: "Dec 27, 2026",
  status_note: "Output per hour rose 1.4% after inflation in the year to March 2026, but 1.0 point of that came from shorter hours, and growth was almost zero in April–June 2026 (H87).",
  sources: ["H98", "H87", "H88", "H89", "H90", "H91", "H18", "H85", "H43", "D50", "P34", "P35", "P36", "P37", "P38"],

  trend: `
    <p><b>Each hour of work produces more, but Japan sits low on the list.</b> It ranked 31st of 38 OECD
    countries in 2025, the lowest since the ranking's first year, 1970. (H98) The number itself is still rising: output
    per hour rose 1.4% after inflation in the year to March 2026, then went almost flat. (H87)</p>
    <p>The average can rise in more than one way: firms get better, work moves to stronger firms, or weak
    firms close. The number can look the same. Life in a small town does not.</p>`,

  data: `
    <img src="charts/corporate/productivity-c1.svg" alt="Output per hour worked, 2010 to 2025: Japan from $40.2 to $62.5, OECD average from $47.6 to $80.3, United States from $60.6 to $104.8">
    <p class="cap">Output per hour worked, every year 2010–2025, in US dollars adjusted for each country's
    price level. Rising prices lift all three lines and widen the dollar gaps, so compare shares: Japan was
    at 66% of the US figure in 2010 and 60% in 2025. Japan Productivity Center, from OECD data. The US
    figures were revised in this edition, so older versions of this chart do not match. (H98)</p>
    <p><b>The level:</b> $62.5 an hour in 2025. The OECD average was $80.3. In yen that is ¥6,072, at
    a rate that adjusts for prices (about ¥97 to the dollar), not the market rate. (H98)</p>
    <p><b>The gap:</b> an hour of work in Japan produced 75% of the US figure in 1997, the closest it
    came, and 60% in 2025. (H98)</p>
    <p><b>The newest year:</b> up 1.4% after inflation in the year to March 2026, the most in four years.
    Shorter hours supplied 1.0 point of that. Per worker the gain was 0.4%. By April–June 2026 growth was
    almost zero. (H87)</p>
    <p class="cap">Two things at once: Japan is low on the list, yet in 2025 its output per hour grew 2.6% after
    inflation, the fastest in the G7. Most of that came from shorter hours: per worker the gain was 0.6%. (H98)</p>`,

  affects: ["household/real-wages", "household/food-prices", "corporate/bankruptcies",
            "corporate/zombie-firms", "corporate/labor-shortage", "demographic/births",
            "demographic/foreign-workers"],

  commentary: `
    <h4>Waiting for the stamp</h4>
    <p>There is a story people told after the Kobe earthquake of 1995. The army trucks are loaded and lined
    up at the gate. They are waiting for the governor's hanko, the red seal that makes a paper official.
    The seal arrives, but it is stamped a little crooked, so the paper goes back to be stamped again. When
    the trucks finally leave, they stop at every red light.</p>
    <p>It is a joke, not a record. But people laughed because they knew the feeling, and parts of the real
    timeline are not far off. The quake hit at 5:46 in the morning. The troops were called up at 6:00. The
    governor's formal request came just after 10:00. Army vehicles did not count as emergency vehicles
    then, and soldiers were not allowed to move abandoned cars out of the way. (P38) The quake
    itself made it hard to see what was going on, so the stamp was never the only reason (a reading). No source we found ties a
    number of deaths to the wait.</p>
    <p>Now the second half, which is told less often. The law was changed within months. When the great
    earthquake struck in 2011, the governor of Iwate's request came six minutes later. (P38) That is how
    Japan often works (a reading): slow and careful the first time, then every point is discussed and
    written down, and the second time it is excellent.</p>
    <p>Hold on to that pattern. It may explain a lot about the number on this page, and about the problem with
    it. An earthquake comes again. A slow squeeze gives no second time.</p>

    <h4>What this number is</h4>
    <p>Productivity here is the value a country produces, divided by the hours people work. It does not
    measure how hard anyone works. A careful worker with slow tools, or with three approvals to wait
    for, still counts as low productivity.</p>

    <h4>One number, three stories</h4>
    <p>Here is an invented example. A town has two bakeries with one baker each. One makes 50 loaves an
    hour, the other 30. The average is 40.</p>
    <p><b>Story one:</b> the slower bakery gets a better oven and also reaches 50. The average is now 50,
    and the town has two good bakeries making 100 loaves an hour.</p>
    <p><b>Story two:</b> the slower baker goes to work at the better shop, and the customers follow. With
    two bakers at 50 each, the average is 50 and the town still gets its 100 loaves, from one shop
    instead of two.</p>
    <p><b>Story three:</b> the slower bakery closes and nobody takes its place. The average is also 50. But
    the town now gets half the bread, and one baker is looking for work.</p>
    <p>The average is the same in all three. So when Japan's number rises, the first question is which story
    lifted it. The national figure cannot say.</p>

    <h4>Which story is Japan in?</h4>
    <p>One study followed Japanese firms from 1999 to 2020. Until about 2005, most of the gain came from
    large firms getting better. Since the 2010s the main driver has been story two: work moving between
    firms. Inside small firms, improvement was "almost negligible". Small firms as a group still gained,
    because new ones started and better ones grew. (H88)</p>
    <p>Story three is less simple than it looks. Firms that quietly closed did tend to produce less per
    worker than those that stayed. But firms that were bought, and even those that went bankrupt, had
    produced more. (H88) A company can be good at its work and still run out of money, or out of a
    successor. The study stops in 2020, so it does not cover the years since.</p>
    <p>The OECD worries about the opposite: that guarantees and cheap loans keep weak firms going and hold
    workers back from stronger ones. (H90) Both can be true. The hard case is a town with no stronger firm
    nearby (a reading).</p>

    <h4>A similar puzzle in the zombie count</h4>
    <p>"Zombie" firms are older firms that could not cover their interest from profit for three years in a
    row. The count fell to about 210,000 in FY2024. Teikoku Databank, which counts them, credits recovery
    and higher selling prices, but also firms leaving. In 2024, across all firms and not only zombies, 9,901
    went bankrupt and about 69,000 closed on their own. (H18) A better number again, and again two very
    different reasons behind it.</p>

    <h4>Factories moved, shops did not</h4>
    <p>After inflation, output per worker in factories rose about 44% from 2000 to 2024. In shops,
    wholesalers, restaurants and hotels it fell about 7%. (H98) That is per worker, not per hour, and
    these jobs have more part-timers than before, so part of the fall is shorter hours (a reading). The newest year shows the same weak spot: retail fell 1.3% and
    restaurants 1.0%. Factories were not a bright spot either: they slipped 0.1%, a fourth yearly fall. (H87)</p>

    <h4>Why the level is low</h4>
    <p>Nobody has one agreed answer. The weak yen is not it: this ranking already adjusts for prices. (H98)
    Better service explains some. Japanese shops and trains give more for the same money, but counting
    that adds only about 10%, and a large gap remains. How hours are counted is not the main cause either.
    One economist who went through the list thought the likeliest cause was that workers and money move too
    slowly between firms, while saying that no single cause is proven. (H91)</p>

    <h4>Why it is slow to change</h4>
    <p>Money is probably not the only barrier (a reading). As a group, firms with under ¥100 million in
    capital hold about three months of sales in cash, more than the biggest firms do. That is before
    subtracting what they owe, and the average hides firms with almost none. (H85)</p>
    <p>One reading is that the way of working matters as much as the tools. Careful group decisions help
    make products that last, but they take time, and new software on top of the same approval steps
    changes little. An owner near retirement with no successor also has little reason to invest. Against
    this, international surveys rate Japanese management near the top. (H91) So the habit is a likely part
    of the story, not a measured one.</p>

    <h4>Japan already tried</h4>
    <p>This is not a problem nobody noticed. In December 2017 the government declared a "productivity
    revolution" and set a goal of 2% growth a year up to 2020. None of the three years reached it, and only
    the last can be blamed on the pandemic. (P34) That does not prove the plan did nothing. Nobody
    measured what would have happened without it.</p>
    <p>It also paid small firms to buy software: ¥146 billion over three years. When auditors looked at 342
    of the projects, 271 had reported wrong productivity figures. They concluded that the real effect could
    not be accurately known. (P35) So nobody can tell whether the software failed or helped.</p>
    <p>And then there is the stamp itself. In 2020 one minister went after the hanko in government
    paperwork. Of 14,992 procedures that asked for a seal, 14,909 were to drop it. Only 83 kept it. (P36)
    When one office owned the rule and chose to change it, the decision came fast.</p>

    <h4>The digital stamp that is already there</h4>
    <p>If a red seal can hold up a decision, the obvious fix is a digital one, registered with the state,
    that you can use from anywhere. Japan has had one for companies since 2000. About 86,000 use it, out of
    roughly 2.8 million: about 3%. For most of that time it needed special software on a
    Windows computer in the office. Since July 2026 a company can sign from a phone, so far only for
    government services. (P37) Some firms use private signing services instead, so this is not a count of
    everyone who signs digitally.</p>
    <p>The tool was never missing. What is missing is the everyday habit around it (a reading).</p>

    <h4>Where AI could fit</h4>
    <p>This is where the next chance may be (a reading). Picture the same approval with an AI assistant
    doing the walking. It writes up the meeting. It finds who has to approve, checks the registry, and
    sends that person an alert. They sign in, read one page, and stamp. The person still decides. Only the
    waiting is gone.</p>
    <p>Japan has an advantage here that is easy to miss. An assistant like this needs clear, written steps
    to follow, and writing down every step is what careful Japanese firms do well. The same notebook that
    makes the second time excellent could teach the machine (a reading).</p>
    <p>The catch is time, and size. The people who wrote those notebooks are retiring. And in many small
    firms there is no notebook: the owner is the procedure (a reading). Half of small businesses with
    employees still record attendance by hand on paper. Of the smaller firms that had not used AI, 63% said
    they could not picture which task it would do. Only 14% named the budget. (H89) More than money, they
    lack someone to show them where to start (a reading).</p>

    <h4>Why it matters so much</h4>
    <p>Many fixes move a cost from one group to another. Higher productivity is different: it can work
    with fewer people. If each hour produces more, a firm can raise pay without raising prices as much
    or draining its own profit. It makes room for higher pay. It does not promise it: from 2019 to 2025 output per hour
    grew, while the change in real pay was the worst in the G7. (H98)</p>

    <h4>The other side</h4>
    <p>Japan is not standing still. From 2019 to 2025 output per hour grew 5.0%
    after inflation, second in the G7. (H98) In the year to March 2026 it reached its highest level since
    comparable figures begin in 1994. (H87) Smaller firms produced about 25% more per hour in FY2024 than in FY2015,
    probably before taking out inflation. (H89) And doing the same work in fewer hours, as in the latest
    year, is a real gain, not a trick of the numbers.</p>

    <h4>Where it could go</h4>
    <p>Four paths, all readings. <b>Firms improve:</b> with too few workers, unneeded steps are dropped
    and the firms that remain do more with less. <b>Firms disappear:</b> the average rises mainly
    because weak firms close. <b>A split:</b> large firms adopt new tools, small ones do not, and the
    distance between them widens. <b>Late:</b> the tools are there, but the permission to use them comes
    after the people have gone. Parts of all four can happen together.</p>

    <h4>Where it pushes next</h4>
    <p><b>Pay and prices</b> (a reading). Without gains, a pay rise has to come out of profit or go into
    prices. <b>Small firms</b> (a reading). Bankruptcies blamed on staff shortages, at firms of all sizes,
    reached 418 in January–October 2026 by Tokyo Shoko Research's count, already more than in all of 2025.
    (H43) Firms that produce little per hour have the least room to match higher pay. <b>Births</b> (a
    reading). The same output in fewer hours could leave more time for family, if firms give the time back.
    <b>Foreign workers</b> (a government plan). To fill a gap of 389,000 farm workers by FY2028, the plan
    counts on productivity for more than half and on foreign workers for about a quarter. (D50) The number
    of foreign workers is capped, so if the gains fall short it cannot simply rise to fill the hole (a
    reading).</p>

    <h4>What to watch</h4>
    <p>Two reports from the Japan Productivity Center: the world comparison in late December, and the
    figures for Japan itself in November. (H98, H87) When the average moves, look at closures in the same
    year. The healthier sign would be small firms producing more per hour for several years without a wave
    of closures. And one small thing to look for: a step in the paperwork that disappears, and nobody
    misses it.</p>`
};
