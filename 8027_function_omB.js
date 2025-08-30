function omB({
  onChange: A,
  options: B,
  input: Q,
  filePath: Z,
  ideName: G
}) {
  return qX.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    borderColor: "permission",
    marginTop: 1,
    paddingLeft: 1,
    paddingRight: 1,
    paddingBottom: 1
  }, qX.createElement(k, {
    flexDirection: "column",
    padding: 1
  }, qX.createElement(O, {
    bold: true,
    color: "permission"
  }, "Opened changes in ", G, " ⧉"), gZ1() && qX.createElement(O, {
    dimColor: true
  }, "Save file to continue…")), qX.createElement(k, {
    flexDirection: "column"
  }, qX.createElement(O, null, "Do you want to make this edit to", " ", qX.createElement(O, {
    bold: true
  }, DO5(Z)), "?"), qX.createElement(SA, {
    options: B.map(Y => ({
      label: Y.label,
      value: Y.label
    })),
    onChange: Y => {
      let I = B.find(W => W.label === Y);
      if (I) {
        A(I.option, Q);
      }
    },
    onCancel: () => A({
      type: "reject"
    }, Q)
  })));
}