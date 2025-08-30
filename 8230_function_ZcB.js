function ZcB({
  runningShellCount: A,
  shellsSelected: B,
  showHint: Q,
  hasSeenShellsHint: Z = false
}) {
  return nQ.createElement(nQ.Fragment, null, nQ.createElement(O, {
    color: B ? "text" : "permission",
    inverse: B,
    bold: B
  }, B ? " " : "", A, " ", A === 1 ? "bash" : "bashes", " ", "running", B ? " " : ""), Q && nQ.createElement(nQ.Fragment, null, nQ.createElement(O, {
    dimColor: true
  }, "·"), nQ.createElement(O, {
    dimColor: true
  }, B ? "Enter to view shells" : !Z ? "↓ to view" : "? for shortcuts")));
}