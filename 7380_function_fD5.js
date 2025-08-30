function fD5({
  runningIDEs: A,
  onSelectIDE: B,
  onDone: Q
}) {
  let Z = I2();
  let [G, Y] = $9.useState(A[0] ?? "");
  let I = $9.useCallback(J => {
    B(J);
  }, [B]);
  let W = A.map(J => ({
    label: wM(J),
    value: J
  }));
  s0((J, X) => {
    if (X.escape) {
      Q();
    }
  });
  return $9.default.createElement($9.default.Fragment, null, $9.default.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    borderColor: "ide",
    marginTop: 1,
    paddingX: 2,
    paddingY: 1,
    width: "100%"
  }, $9.default.createElement(k, {
    marginBottom: 1
  }, $9.default.createElement(O, {
    color: "ide"
  }, "Select IDE to install extension:")), $9.default.createElement(k, {
    flexDirection: "column",
    paddingX: 1
  }, $9.default.createElement(SA, {
    focusValue: G,
    options: W,
    onFocus: J => Y(J),
    onChange: J => {
      Y(J);
      I(J);
    },
    onCancel: () => Q()
  }))), $9.default.createElement(k, {
    paddingLeft: 3
  }, $9.default.createElement(O, {
    dimColor: true
  }, Z.pending ? $9.default.createElement($9.default.Fragment, null, "Press ", Z.keyName, " again to exit") : $9.default.createElement($9.default.Fragment, null, "Enter to confirm · Esc to cancel"))));
}