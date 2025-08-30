function rgB({
  param: A,
  addMargin: B,
  tools: Q,
  verbose: Z,
  erroredToolUseIDs: G,
  inProgressToolUseIDs: Y,
  resolvedToolUseIDs: I,
  progressMessagesForMessage: W,
  shouldAnimate: J,
  shouldShowDot: X,
  inProgressToolCallCount: F
}) {
  let V = CQ();
  let [K] = pB();
  let H = Q.find(M => M.name === A.name);
  if (!H) {
    w1(new Error(`Tool ${A.name} not found`));
    return null;
  }
  let z = I.has(A.id);
  let D = !Y.has(A.id) && !z;
  let C = D ? "secondaryText" : undefined;
  let w = H.inputSchema.safeParse(A.input);
  let L = H.userFacingName(w.success ? w.data : undefined);
  let N = H.userFacingNameBackgroundColor?.(w.success ? w.data : undefined);
  if (L === "") {
    return null;
  }
  let T = w.success ? _N5(H, w.data, {
    theme: K,
    verbose: Z
  }) : null;
  if (T === null) {
    return null;
  }
  return RF.default.createElement(k, {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: B ? 1 : 0,
    width: "100%"
  }, RF.default.createElement(k, {
    flexDirection: "column"
  }, RF.default.createElement(k, {
    flexDirection: "row",
    flexWrap: "nowrap",
    minWidth: L.length + (X ? 2 : 0)
  }, X && (D ? RF.default.createElement(k, {
    minWidth: 2
  }, RF.default.createElement(O, {
    color: C
  }, qM)) : RF.default.createElement(sgB, {
    shouldAnimate: J,
    isUnresolved: !z,
    isError: G.has(A.id)
  })), RF.default.createElement(k, {
    flexShrink: 0
  }, RF.default.createElement(O, {
    bold: true,
    wrap: "truncate-end",
    backgroundColor: N,
    color: N ? "inverseText" : undefined
  }, L)), T !== "" && RF.default.createElement(k, {
    flexWrap: "nowrap"
  }, RF.default.createElement(O, null, "(", T, ")"))), !z && !D && vN5(H, Q, W, {
    verbose: Z,
    inProgressToolCallCount: F
  }, V), !z && D && bN5(H)));
}