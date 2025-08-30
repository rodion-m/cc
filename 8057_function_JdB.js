function JdB({
  file_path: A,
  content: B,
  verbose: Q
}) {
  let Z = Dg1.useMemo(() => M1().existsSync(A), [A]);
  let G = Dg1.useMemo(() => {
    if (!Z) {
      return "";
    }
    let I = RJ(A);
    return M1().readFileSync(A, {
      encoding: I
    });
  }, [A, Z]);
  let Y = Dg1.useMemo(() => {
    if (!Z) {
      return null;
    }
    return mU({
      filePath: A,
      fileContents: G,
      edits: [{
        old_string: G,
        new_string: B,
        replace_all: false
      }]
    });
  }, [Z, A, G, B]);
  return CD.createElement(k, {
    borderColor: "secondaryBorder",
    borderStyle: "round",
    flexDirection: "column",
    paddingX: 1
  }, CD.createElement(k, {
    paddingBottom: 1
  }, CD.createElement(O, {
    bold: true
  }, Q ? A : yO5(BA(), A))), Y ? GH(Y.map(I => CD.createElement(YH, {
    key: I.newStart,
    patch: I,
    dim: false
  })), I => CD.createElement(O, {
    color: "secondaryText",
    key: `ellipsis-${I}`
  }, "...")) : CD.createElement(ZH, {
    code: B || "(No content)",
    language: jO5(A).slice(1)
  }));
}