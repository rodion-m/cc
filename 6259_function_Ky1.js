function Ky1({
  lastLines: A,
  elapsedTimeSeconds: B,
  totalLines: Q
}) {
  let G = JF((A ?? "").trim()).split(`
`).filter(J => J);
  let Y = G.slice(-5).join(`
`);
  let I = Q ? Math.max(0, Q - 5) : 0;
  let W = B !== undefined ? ` (${B}s)` : "";
  if (!G.length) {
    return Px.default.createElement(jA, null, Px.default.createElement(O, {
      color: "secondaryText"
    }, "Running…", W));
  }
  return Px.default.createElement(jA, null, Px.default.createElement(k, {
    flexDirection: "column"
  }, Px.default.createElement(k, {
    height: Math.min(5, G.length),
    flexDirection: "column",
    overflow: "hidden"
  }, Px.default.createElement(O, {
    color: "secondaryText"
  }, Y)), (I > 0 || W) && Px.default.createElement(O, {
    color: "secondaryText"
  }, I > 0 && `+${I} more line${I === 1 ? "" : "s"}`, W)));
}