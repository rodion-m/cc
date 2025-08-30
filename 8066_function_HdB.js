function HdB(A) {
  let B = J => {
    let X = lM.inputSchema.safeParse(J);
    if (!X.success) {
      w1(new Error(`Failed to parse notebook edit input: ${X.error.message}`));
      return {
        notebook_path: "",
        new_source: "",
        cell_id: ""
      };
    }
    return X.data;
  };
  let Q = B(A.toolUseConfirm.input);
  let {
    notebook_path: Z,
    edit_mode: G,
    cell_type: Y
  } = Q;
  let I = Y === "markdown" ? "markdown" : "python";
  let W = G === "insert" ? "insert this cell into" : G === "delete" ? "delete this cell from" : "make this edit to";
  return FW1.default.createElement(DO, {
    toolUseConfirm: A.toolUseConfirm,
    toolUseContext: A.toolUseContext,
    onDone: A.onDone,
    onReject: A.onReject,
    title: "Edit notebook",
    question: FW1.default.createElement(O, null, "Do you want to ", W, " ", FW1.default.createElement(O, {
      bold: true
    }, fO5(Z)), "?"),
    content: FW1.default.createElement(KdB, {
      notebook_path: Q.notebook_path,
      cell_id: Q.cell_id,
      new_source: Q.new_source,
      cell_type: Q.cell_type,
      edit_mode: Q.edit_mode,
      verbose: A.verbose,
      width: A.verbose ? 120 : 80
    }),
    path: Z,
    completionType: "tool_use_single",
    languageName: I,
    parseInput: B
  });
}