renderToolResultMessage({
    bytes: A,
    code: B,
    codeText: Q,
    result: Z
  }, G, {
    verbose: Y
  }) {
    let I = PJ(A);
    if (Y) {
      return TH.default.createElement(k, {
        flexDirection: "column"
      }, TH.default.createElement(jA, {
        height: 1
      }, TH.default.createElement(O, null, "Received ", TH.default.createElement(O, {
        bold: true
      }, I), " (", B, " ", Q, ")")), TH.default.createElement(k, {
        flexDirection: "column"
      }, TH.default.createElement(O, null, Z)));
    }
    return TH.default.createElement(jA, {
      height: 1
    }, TH.default.createElement(O, null, "Received ", TH.default.createElement(O, {
      bold: true
    }, I), " (", B, " ", Q, ")"));
  }