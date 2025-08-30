function Py1({
  filePath: A,
  structuredPatch: B,
  style: Q,
  verbose: Z
}) {
  let {
    columns: G
  } = CQ();
  let Y = B.reduce((V, K) => V + K.lines.filter(H => H.startsWith("+")).length, 0);
  let I = B.reduce((V, K) => V + K.lines.filter(H => H.startsWith("-")).length, 0);
  let W = Eh(A);
  let J = kj6(KQ(), "CLAUDE.md");
  let X = W === J;
  let F = k4.createElement(O, null, "Updated", " ", k4.createElement(O, {
    bold: true
  }, Z ? A : yj6(BA(), A)), Y > 0 || I > 0 ? " with " : "", Y > 0 ? k4.createElement(k4.Fragment, null, k4.createElement(O, {
    bold: true
  }, Y), " ", Y > 1 ? "additions" : "addition") : null, Y > 0 && I > 0 ? " and " : null, I > 0 ? k4.createElement(k4.Fragment, null, k4.createElement(O, {
    bold: true
  }, I), " ", I > 1 ? "removals" : "removal") : null);
  if (Q === "condensed" && !Z) {
    return F;
  }
  return k4.createElement(jA, null, k4.createElement(k, {
    flexDirection: "column"
  }, k4.createElement(O, null, F), GH(B.map(V => k4.createElement(k, {
    flexDirection: "column",
    key: V.newStart
  }, k4.createElement(YH, {
    patch: V,
    dim: false,
    width: G - 12
  }))), V => k4.createElement(k, {
    key: `ellipsis-${V}`
  }, k4.createElement(O, {
    color: "secondaryText"
  }, "..."))), X && k4.createElement(k, {
    marginTop: 1
  }, k4.createElement(O, null, k4.createElement(O, {
    bold: true
  }, "Tip:"), " Use", " ", k4.createElement(O, {
    color: "remember"
  }, "# to memorize"), " shortcut to quickly add to CLAUDE.md"))));
}