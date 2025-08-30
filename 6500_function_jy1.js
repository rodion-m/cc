function jy1({
  file_path: A,
  operation: B,
  patch: Q,
  style: Z,
  verbose: G
}) {
  let {
    columns: Y
  } = CQ();
  let I = iI.createElement(k, {
    flexDirection: "row"
  }, iI.createElement(O, {
    color: "error"
  }, "User rejected ", B, " to "), iI.createElement(O, {
    bold: true,
    color: "error"
  }, G ? A : lj6(BA(), A)));
  if (Z === "condensed" && !G) {
    return I;
  }
  return iI.createElement(jA, null, iI.createElement(k, {
    flexDirection: "column"
  }, I, GH(Q.map(W => iI.createElement(k, {
    flexDirection: "column",
    key: W.newStart
  }, iI.createElement(YH, {
    patch: W,
    dim: true,
    width: Y - 12
  }))), W => iI.createElement(k, {
    key: `ellipsis-${W}`
  }, iI.createElement(O, {
    color: "secondaryText"
  }, "...")))));
}