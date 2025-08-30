function KcB({
  tokenUsage: A
}) {
  let {
    percentLeft: B,
    isAboveWarningThreshold: Q,
    isAboveErrorThreshold: Z
  } = WS(A);
  let G = bPB();
  if (!Q || G) {
    return null;
  }
  let Y = Id();
  return yH.createElement(k, {
    flexDirection: "row"
  }, yH.createElement(O, {
    color: V0().autoCompactEnabled ? "secondaryText" : Z ? "error" : "warning"
  }, Y ? yH.createElement(yH.Fragment, null, "Context left until auto-compact: ", B, "%") : yH.createElement(yH.Fragment, null, "Context low (", B, "% remaining) · Run /compact to compact & continue")));
}