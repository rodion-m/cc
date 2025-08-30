function VvB({
  sections: A,
  version: B,
  onClose: Q
}) {
  s0((J, X) => {
    if (X.return || X.escape) {
      Q();
    }
  });
  let Z = I2(Q);
  let [{
    mainLoopModel: G,
    maxRateLimitFallbackActive: Y
  }] = k9();
  let I = he();
  let W = UU5(G, Y, I.resetsAt);
  A = [...A, {
    title: "Model",
    command: "/model",
    items: [{
      label: W,
      type: "info"
    }]
  }];
  return _9.createElement(k, {
    flexDirection: "column",
    width: "100%",
    padding: 1
  }, _9.createElement(k, {
    flexDirection: "column",
    gap: 1
  }, _9.createElement(k, {
    flexDirection: "column"
  }, _9.createElement(k, null, _9.createElement(O, {
    bold: true
  }, "Claude Code "), _9.createElement(O, {
    color: "secondaryText"
  }, "v", B)), _9.createElement(k, null, _9.createElement(O, {
    color: "secondaryText"
  }, " L "), _9.createElement(O, null, "Session ID: ", i2()))), A.map((J, X) => (J.items && J.items.length > 0 || J.content) && _9.createElement(k, {
    key: X,
    flexDirection: "column",
    gap: 0
  }, _9.createElement(k, null, _9.createElement(O, {
    bold: true
  }, J.title, " "), J.command && _9.createElement(O, {
    color: "secondaryText"
  }, "• ", J.command)), J.items?.map((F, V) => _9.createElement($U5, {
    key: V,
    item: F
  })), J.content)), _9.createElement(k, {
    marginTop: 1
  }, Z.pending ? _9.createElement(O, {
    dimColor: true
  }, "Press ", Z.keyName, " again to exit") : _9.createElement(qv, null))));
}