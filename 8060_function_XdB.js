function XdB(A) {
  let B = W => {
    return ZD.inputSchema.parse(W);
  };
  let Q = B(A.toolUseConfirm.input);
  let {
    file_path: Z,
    content: G
  } = Q;
  let Y = dd.useMemo(() => M1().existsSync(Z), [Z]);
  let I = Y ? "overwrite" : "create";
  return dd.default.createElement(DO, {
    toolUseConfirm: A.toolUseConfirm,
    toolUseContext: A.toolUseContext,
    onDone: A.onDone,
    onReject: A.onReject,
    title: Y ? "Overwrite file" : "Create file",
    question: dd.default.createElement(O, null, "Do you want to ", I, " ", dd.default.createElement(O, {
      bold: true
    }, kO5(Z)), "?"),
    content: dd.default.createElement(JdB, {
      file_path: Z,
      content: G,
      verbose: A.verbose
    }),
    path: Z,
    completionType: "write_file_single",
    languageName: by(Z),
    parseInput: B,
    ideDiffSupport: _O5
  });
}