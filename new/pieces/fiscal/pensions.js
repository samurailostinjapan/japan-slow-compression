PAGES["fiscal/pensions"] = {
  draft: true,
  sources: ["F33", "D13", "F43", "D44", "F25", "H58", "D40", "H99"],
  status_note: "There is no new official pension projection this year (the 61.2% figure is for FY2024, F33), and the signs since then pull both ways, with real wages up ten months in a row through October (H58) but births down to 1.14 per woman in 2025 (D40).",
  status_as_of: "Dec 25, 2026",

  trend: `
    <p><b>Built to pay less, relative to wages.</b> A model pension today replaces about 61% of an average
    worker's take-home pay. In every official case that share falls, and pensions already rose less than prices. In the case closest to the last 30
    years it ends near 50%, the level the law commits to keep. Today's low births would
    push it below that around FY2055; more people arriving from abroad would lift it. (F33)</p>`,

  data: `
    <img src="charts/fiscal/pensions-c1.svg" alt="Pension replacement rate today and final level by case">
    <p class="cap">The bar is how much of a worker's take-home pay the pension of a model couple comes to.
    Model replacement rate, %. All but "today" are official projections from the 2024 review.
    "Some growth" is the review's growth-transition case. The dashed line is 50%, the level the law commits to keep (F33).</p>
    <p><b>In plain terms:</b> a model couple's pension is now about six-tenths of what an average worker
    takes home. In the case closest to the last 30 years it ends at about half. (F33)</p>
    <p><b>Today:</b> 61.2%, against a take-home pay base of about ¥370k a month. (F33)</p>
    <p><b>The case like the last 30 years:</b> 50.4% by 2057. With fewer births, 46.8%. If the economy
    does not grow at all per person, the national pension's reserves run out in FY2059 and the rate drops to 33–37%. (F33)</p>
    <p><b>This year:</b> pensions for FY2026 rose 1.9–2.0%, after prices rose 3.2% in 2025. (H99)</p>
    <p><b>In yen:</b> the model household gets about ¥226k a month now. In the 30-year case it gets about ¥211k by 2057, in 2024
    prices: about 7% less, while pay grows. The basic part falls more, from ¥134k to ¥107k, about 20%. (F33)</p>
    <p class="cap">Today's rate beats the last plan, while real wages, which the plan
    assumed would rise, fell in 2022–25. (F33)</p>`,

  affects: ["fiscal/social-security", "fiscal/budget", "demographic/aging", "demographic/births",
            "demographic/foreign-workers", "household/real-wages", "political/2028-election"],

  commentary: `
    <h4>What the replacement rate compares</h4>
    <p>The "replacement rate" compares a model pension with the average take-home pay of people working
    today: about six yen of pension for every ten yen of pay. (F33) The model is a couple: one partner worked four decades as an employee at average pay, the other
    receives the basic pension. In FY2024 it was 61.2%: 36.2% from the basic pension everyone gets and
    25.0% from the earnings-related part. (F33)</p>

    <h4>Why it is built to fall, and what the 50% line does</h4>
    <p>Since 2004, Japan's pension rules let benefits rise more slowly than wages for many years, so that
    the system's money lasts. This automatic trimming is how the system balances itself without raising
    contributions further. The same 2004 law commits the government to keep the model rate at 50% or more.
    Every five years the health ministry checks the path. If a check shows the rate will fall below 50%
    before the next one, the law requires the government to act: stop the trimming and rethink benefits and
    contributions together. So 50% is not a floor that holds by itself; it is a commitment with a trigger.
    (F33)</p>

    <h4>The cases</h4>
    <p>The cases in the 2024 check differ by how fast real wages grow. With strong growth the rate settles near 57%
    by the late 2030s. In the case closest to the last 30 years, with real wages up 0.5% a year, it keeps
    falling until 2057 and ends at 50.4%. (F33) Inside that case, the basic pension, the part everyone gets,
    including the self-employed and low-paid, takes most of the cut, from 36.2% to 25.5%. (F33) A 2025 law
    answers part of this: if the 2029 check shows the basic pension falling, the government must take legal steps to end its
    trimming early. How to pay for that is not decided. (F33)</p>

    <h4>Births change the answer</h4>
    <p>The headline cases assume about 1.36 children per woman. On the low path, 1.13, the 30-year case
    ends at 46.8%, below the 50% line from FY2055. Japan was already at 1.14 in 2025. (F33) So on recent
    wages and today's births the path crosses the legal line, which would set off the review the law
    requires. What that review would change is not decided.</p>

    <h4>Better than planned, so far</h4>
    <p>The 2019 check expected 60.0–60.9% for FY2024; it came in at 61.2%. (F33) More people work than
    assumed, and immigration is higher: net arrivals were 240k in 2023 against 164k in the plan. At 250k a
    year, the 30-year case ends at 52.0%. (F33) Foreign workers are inside the system: 3.18M were enrolled
    in public pensions in March 2026. (D13)</p>

    <h4>Why "better" needs a careful read</h4>
    <p>The rate compares pensions to current pay. When pay is weak, the ratio can look better than the life
    it buys. Real wages fell in 2022–25, so part of today's better result may come from weak pay rather than strong
    pensions. That reading is not yet confirmed. (F33)</p>

    <h4>Where it pushes next</h4>
    <p>A smaller pension relative to pay means older people lean more on savings, work or family (a reading).
    The health ministry has begun to review whether 65 should stay the line for "elderly" (measured: the
    review exists; no change is set). (D44) The new worker benefit from the food-tax cut leaves pensioners
    out; a review for non-working elderly is tied to the next pension check. (F25, F43)</p>

    <h4>What to watch</h4>
    <div class="marks">
    <p class="tighter"><b>Tighter if both happen</b><br>1. births fall below 1.13 per woman, the low path in the 2024 check (F33)<br>
    2. real wages start falling again, after ten months of rises (H58)</p>
    <p class="easier"><b>Easier if both happen</b><br>1. births hold above 1.13 per woman (F33)<br>
    2. real wages grow by 0.5% a year or more, the pace in the 30-year case (F33)</p>
    </div>
    <p class="cap">Our own cut-offs, not official ones. These two drive the official cases; they do not measure pensions themselves.</p>
    <p>Also: net migration, now running above plan, the next check in 2029, and any move from reviewing the age-65 line to changing when benefits start. (F33, D44)</p>`
};
