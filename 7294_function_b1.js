function $b1({
  initial: A,
  onSelect: B
}) {
  let Q = A === null ? rN0 : A;
  let [Z, G] = ePB.useState(Q);
  let Y = $A2();
  let I = I2();
  let W = o2() && !OG();
  return $5.createElement(k, {
    flexDirection: "column"
  }, $5.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    borderColor: "remember",
    paddingX: 2,
    paddingY: 1,
    width: "100%"
  }, $5.createElement(k, {
    marginBottom: 1,
    flexDirection: "column"
  }, $5.createElement(O, {
    color: "remember",
    bold: true
  }, "Select Model"), $5.createElement(O, {
    dimColor: true
  }, "Switch between Claude models. Applies to this session and future Claude Code sessions. For custom model names, specify with --model.")), $5.createElement(k, {
    flexDirection: "column",
    paddingX: 1
  }, $5.createElement(SA, {
    defaultValue: Z,
    focusValue: Y.some(J => J.value === Z) ? Z : Y[0]?.value ?? undefined,
    options: Y.map(J => ({
      ...J,
      value: J.value === null ? rN0 : J.value
    })),
    onFocus: J => G(J),
    onChange: J => B(J === rN0 ? null : J),
    onCancel: () => {}
  })), W && $5.createElement(k, {
    marginTop: 1,
    flexDirection: "column"
  }, $5.createElement(O, {
    dimColor: true
  }, "Want Opus 4.1? Run ", $5.createElement(O, {
    color: "remember"
  }, "/upgrade"), " to upgrade to Max"))), $5.createElement(k, {
    paddingX: 1
  }, $5.createElement(O, {
    dimColor: true
  }, I.pending ? $5.createElement($5.Fragment, null, "Press ", I.keyName, " again to exit") : $5.createElement($5.Fragment, null, "Enter to confirm · Esc to exit"))));
}