function DO({
  toolUseConfirm: A,
  toolUseContext: B,
  onDone: Q,
  onReject: Z,
  title: G,
  question: Y = "Do you want to proceed?",
  content: I,
  completionType: W = "tool_use_single",
  languageName: J = "none",
  path: X,
  parseInput: F,
  operationType: V = "write",
  ideDiffSupport: K
}) {
  let H = B.getToolPermissionContext();
  zO(A, {
    completion_type: W,
    language_name: J
  });
  let z = amB({
    filePath: X || "",
    completionType: W,
    languageName: J,
    toolUseConfirm: A,
    toolPermissionContext: H,
    onDone: Q,
    onReject: Z,
    parseInput: F,
    operationType: V
  });
  let D = z.options;
  let C = F(A.input);
  let w = K ? K.getConfig(C) : null;
  let L = w ? {
    onChange: (_, b) => {
      let j = K.applyChanges(C, b.edits);
      z.onChange(_, j);
    },
    toolUseContext: B,
    filePath: w.filePath,
    edits: (w.edits || []).map(_ => ({
      old_string: _.old_string,
      new_string: _.new_string,
      replace_all: _.replace_all || false
    })),
    editMode: w.editMode || "single"
  } : {
    onChange: () => {},
    toolUseContext: B,
    filePath: "",
    edits: [],
    editMode: "single"
  };
  let {
    closeTabInIDE: N,
    showingDiffInIDE: T,
    ideName: M
  } = smB(L);
  let P = _ => {
    _.type;
    N?.();
    z.onChange(_, C);
  };
  if (T && w && X) {
    return md.default.createElement(omB, {
      onChange: _ => P(_),
      options: D,
      filePath: X,
      input: C,
      ideName: M
    });
  }
  return md.default.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    borderColor: "permission",
    marginTop: 1,
    paddingLeft: 1,
    paddingRight: 1,
    paddingBottom: 1
  }, md.default.createElement(SE, {
    title: G
  }), I, md.default.createElement(k, {
    flexDirection: "column"
  }, typeof Y === "string" ? md.default.createElement(O, null, Y) : Y, md.default.createElement(SA, {
    options: D.map(_ => ({
      label: _.label,
      value: _.label
    })),
    onChange: _ => {
      let b = D.find(j => j.label === _);
      if (b) {
        P(b.option);
      }
    },
    onCancel: () => P({
      type: "reject"
    })
  })));
}