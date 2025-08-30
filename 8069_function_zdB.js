function zdB(A) {
  let B = W => {
    return kw.inputSchema.parse(W);
  };
  let Q = B(A.toolUseConfirm.input);
  let {
    file_path: Z,
    edits: G
  } = Q;
  let Y = G.length;
  let I = Y === 1 ? "edit" : `${Y} edits`;
  return VW1.default.createElement(DO, {
    toolUseConfirm: A.toolUseConfirm,
    toolUseContext: A.toolUseContext,
    onDone: A.onDone,
    onReject: A.onReject,
    title: "Edit file",
    question: VW1.default.createElement(O, null, "Do you want to make ", I, " to", " ", VW1.default.createElement(O, {
      bold: true
    }, hO5(Z)), "?"),
    content: VW1.default.createElement(Jg1, {
      file_path: Z,
      edits: G.map(W => ({
        old_string: W.old_string,
        new_string: W.new_string,
        replace_all: W.replace_all ?? false
      })),
      verbose: A.verbose
    }),
    path: Z,
    completionType: "str_replace_multi",
    languageName: by(Z),
    parseInput: B,
    ideDiffSupport: gO5
  });
}