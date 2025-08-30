function CI1({
  logs: A,
  maxHeight: B = Infinity,
  onCancel: Q,
  onSelect: Z
}) {
  let {
    columns: G
  } = CQ();
  if (A.length === 0) {
    return null;
  }
  let Y = B - 3;
  let I = Math.max(0, A.length - Y);
  let W = 12;
  let J = 12;
  let X = 10;
  let F = 15;
  let V = A.length.toString().length;
  let K = A.map((H, z) => {
    let D = ei(H.modified).padEnd(W);
    let C = ei(H.created).padEnd(J);
    let w = `${H.messageCount}`.padStart(X);
    let L = (H.gitBranch || "-").substring(0, F - 1).padEnd(F);
    let N = H.summary || H.firstPrompt;
    let T = H.isSidechain ? " (sidechain)" : "";
    let M = 2;
    let P = `${z + 1}.`.padEnd(V + 1);
    let _ = 1;
    let b = 2 + P.length + 1;
    let j = W + J + X + F;
    let l = G - j - b - T.length;
    let u = l > 0 ? `${N.slice(0, Math.max(0, l - 1))}…` : "";
    return {
      label: `${D}${C}${w} ${L}${u}${T}`,
      value: H.value.toString()
    };
  });
  return vV.default.createElement(k, {
    flexDirection: "column",
    height: B - 1
  }, vV.default.createElement(k, {
    paddingLeft: 4 + V
  }, vV.default.createElement(O, {
    bold: true,
    color: "text"
  }, "Modified"), vV.default.createElement(O, null, "    "), vV.default.createElement(O, {
    bold: true,
    color: "text"
  }, "Created"), vV.default.createElement(O, null, "     "), vV.default.createElement(O, {
    bold: true,
    color: "text"
  }, "# Messages"), vV.default.createElement(O, null, " "), vV.default.createElement(O, {
    bold: true,
    color: "text"
  }, "Git Branch"), vV.default.createElement(O, null, "     "), vV.default.createElement(O, {
    bold: true,
    color: "text"
  }, "Summary")), vV.default.createElement(SA, {
    options: K,
    onChange: H => Z(parseInt(H, 10)),
    visibleOptionCount: Y,
    onCancel: Q
  }), I > 0 && vV.default.createElement(k, {
    paddingLeft: 2
  }, vV.default.createElement(O, {
    color: "secondaryText"
  }, "and ", I, " more…")));
}