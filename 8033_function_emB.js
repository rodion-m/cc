function emB(A) {
  let B = W => {
    return KI.inputSchema.parse(W);
  };
  let Q = B(A.toolUseConfirm.input);
  let {
    file_path: Z,
    old_string: G,
    new_string: Y,
    replace_all: I
  } = Q;
  return JW1.default.createElement(DO, {
    toolUseConfirm: A.toolUseConfirm,
    toolUseContext: A.toolUseContext,
    onDone: A.onDone,
    onReject: A.onReject,
    title: "Edit file",
    question: JW1.default.createElement(O, null, "Do you want to make this edit to", " ", JW1.default.createElement(O, {
      bold: true
    }, CO5(Z)), "?"),
    content: JW1.default.createElement(Jg1, {
      file_path: Z,
      edits: [{
        old_string: G,
        new_string: Y,
        replace_all: I || false
      }],
      verbose: A.verbose
    }),
    path: Z,
    completionType: "str_replace_single",
    languageName: by(Z),
    parseInput: B,
    ideDiffSupport: UO5
  });
}