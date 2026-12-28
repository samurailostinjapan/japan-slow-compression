PAGES["fx/us-pressure"] = {
  draft: true,
  sources: ["M37", "M39", "M40", "M41", "M02", "M03", "M10", "M22", "M71", "M73", "M81", "M83", "F49"],
  status_note: "The one measured figure shows US help was tiny, about $0.5 billion against Japan's $96.5 billion (M37, M39), but beyond that there are mostly statements, which point both ways, toward less US help and toward less open US pressure (M73, M81).",

  trend: `
    <p><b>Loud signals, little money.</b> In July the US joined Japan in buying yen, and the market
    took it seriously. It later came out that the US put in about half a billion dollars, a sliver of
    the total. Since then, US words on the yen have gone quieter.</p>`,

  data: `
    <img src="charts/fx/us-pressure-c1.svg" alt="Japan spent 96.5 billion dollars, the US about 0.5 billion">
    <p class="cap">Yen-buying from July 30 to August 3, 2026, billion US dollars. (M37, M39, M40)</p>
    <p><b>In one line:</b> for every $200 spent buying yen in the summer defense, the US put in about
    $1. (M37, M39)</p>
    <p><b>The signal:</b> on July 31 a photo showed a note at the US Treasury Secretary's seat:
    "Buy Japanese Yen $5-10 bil". Days later he said the US would do "whatever it takes". (M40, M41)</p>
    <p><b>The money:</b> the US bought about $0.5 billion of yen on July 31; Japan spent about
    $96.5 billion. The US figure came out only on November 12. (M37, M39)</p>
    <p><b>Since then:</b> after the December 3 call between the two finance chiefs, the US statement
    had no yen warning. (M73)</p>
    <p class="cap">Mixed signals: in public, the US Treasury Secretary said he would not tell the
    Bank of Japan what to do. In a press report (NHK, citing an unnamed US official), he asked privately
    for more rate rises. Japan's finance minister said there was no specific request. (M02, M03, M10)</p>`,

  affects: ["fx/intervention", "fx/yen-level", "monetary/boj-rate", "fiscal/debt"],

  commentary: `
    <h4>Why the US matters for the yen</h4>
    <p>In the July defense the US paid about one dollar in every 200. (M37, M39) Yet it still mattered.
    When Japan buys yen alone, traders know its cash has a limit. When the US joins, they must guess
    how far the two will go together. That guess is what gives joint action its force. In July the US Treasury bought yen
    through its own emergency currency fund, paying with euros: the first US yen-buying since 1998. (M37)</p>

    <h4>The signal</h4>
    <p>The handwritten note was caught by a Reuters photographer at a cabinet meeting. Whether it was left
    in view on purpose is not known; some commentators thought so. (M40) Either way, the market took it
    seriously: in four days the dollar fell from about 164 to about 155 yen. (M37)</p>

    <h4>The money</h4>
    <p>The real size came out on November 12, in the New York Fed's routine quarterly report: about
    $0.5 billion, roughly 0.5% of the joint total. (M37, M83) The next day the yen weakened past 160 again. A former BOJ official, Tohru Sasaki, said people had worried joint action "could be very powerful, but
    this shows that it's not." (M39) Once the market knows the size, the threat is worth less.</p>

    <h4>Where the US really pushes: the BOJ</h4>
    <p>In public, on August 30, the Treasury Secretary called the yen "pretty well contained" and said he
    was "not going to tell" the Bank of Japan (BOJ) what to do. (M02) But in a press report, an unnamed
    US official told NHK that in private meetings the Treasury Secretary called for further rate rises
    and a clear plan for Japan's finances. That is second-hand, and Reuters could not confirm the
    meetings. (M03) Japan's finance minister said there was no specific request. (M10) One reading:
    Washington wants a stronger yen to come from higher Japanese rates, not from US money.</p>

    <h4>The rulebook</h4>
    <p>Twice a year the US Treasury reports on other countries' currencies. Its tests catch countries that
    hold their currency down; Japan does the opposite, so a yen defense trips none of them. (M81)</p>
    <p>Its line on the BOJ has come and gone: a call for more tightening in June 2025, nothing in January
    2026, a softer "normalization would help" in July 2026. (M81)</p>

    <h4>The US bond question</h4>
    <p>To keep defending the yen once its cash ran out, Japan would have to sell some of its US
    government bonds, or borrow dollars against them. (F49) No US law requires approval, but since 2022 the US has asked for "prior
    consultations" before intervention. (M81) One reading: Washington would accept such sales more easily
    if the BOJ raised rates faster. That is a possible path, not a current proposal.</p>

    <h4>The other side</h4>
    <p>The US is not against a stronger yen (a reading, from three signs). Its July currency report calls the yen substantially
    undervalued. (M81) The US President raised concerns about the weak yen in September. (M22) And a press report on
    the December 3 talks says, citing officials, that both sides agreed a too-weak yen is undesirable. (M73)</p>

    <h4>Quiet since then</h4>
    <p>Still, the US statement after that call only "discussed Japan's yen outlook": no warning, no joint
    action. (M73) Former BOJ board member Sayuri Shirai says Washington has little interest in joint action
    now. (M71) Reuters adds that US help looks less likely while the interest rates on US government bonds
    are falling. (M83)</p>

    <h4>Where it pushes next</h4>
    <p class="cap"><i>Measured</i> = already seen in the data. <i>A reading</i> = a likely path, not yet seen.</p>
    <p><b>Japan alone</b> <i>(a reading)</i>. Less US help puts more weight on intervention, reserves and
    the BOJ. If the US keeps leaning on the BOJ, rate rises reach mortgages and the government's interest
    bill.</p>

    <h4>What to watch</h4>
    <p>Whether the next US statement after a yen slide says "disorderly" or mentions joint action, and what
    the next currency report says about the BOJ.</p>`
};
