function Jg1({
  file_path: A,
  edits: B,
  verbose: Q,
  useBorder: Z = true
}) {
  let G = Wg1.useMemo(() => M1().existsSync(A) ? sF(A) : "", [A]);
  let Y = Wg1.useMemo(() => B.map(W => {
    let J = ze(G, W.old_string) || W.old_string;
    return {
      ...W,
      old_string: J
    };
  }), [G, B]);
  let I = Wg1.useMemo(() => mU({
    filePath: A,
    fileContents: G,
    edits: Y
  }), [A, G, Y]);
  return DD.createElement(k, {
    flexDirection: "column"
  }, DD.createElement(k, {
    borderColor: "secondaryBorder",
    borderStyle: Z ? "round" : undefined,
    flexDirection: "column",
    paddingX: 1
  }, DD.createElement(k, {
    paddingBottom: 1
  }, DD.createElement(O, {
    bold: true
  }, Q ? A : QO5(BA(), A))), GH(I.map(W => DD.createElement(YH, {
    key: W.newStart,
    patch: W,
    dim: false
  })), W => DD.createElement(O, {
    color: "secondaryText",
    key: `ellipsis-${W}`
  }, "..."))));
}