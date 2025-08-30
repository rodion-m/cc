function AL0({
  scope: A,
  parsingErrors: B,
  warnings: Q
}) {
  let Z = B.length > 0;
  let G = Q.length > 0;
  if (!Z && !G) {
    return null;
  }
  return u7.default.createElement(k, {
    flexDirection: "column",
    marginTop: 1
  }, u7.default.createElement(k, null, (Z || G) && u7.default.createElement(O, {
    color: Z ? "error" : "warning"
  }, "[", Z ? "Failed to parse" : "Contains warnings", "]", " "), u7.default.createElement(O, null, Xh(A))), u7.default.createElement(k, null, u7.default.createElement(O, {
    dimColor: true
  }, "Location: "), u7.default.createElement(O, {
    dimColor: true
  }, Fz(A))), u7.default.createElement(k, {
    marginLeft: 1,
    flexDirection: "column"
  }, B.map((Y, I) => {
    let W = Y.mcpErrorMetadata?.serverName;
    return u7.default.createElement(k, {
      key: `error-${I}`
    }, u7.default.createElement(O, null, u7.default.createElement(O, {
      color: "secondaryText"
    }, "└ "), u7.default.createElement(O, {
      color: "error"
    }, "[Error]"), u7.default.createElement(O, {
      color: "secondaryText"
    }, " ", W && `[${W}] `, Y.path && Y.path !== "" ? `${Y.path}: ` : "", Y.message)));
  }), Q.map((Y, I) => {
    let W = Y.mcpErrorMetadata?.serverName;
    return u7.default.createElement(k, {
      key: `warning-${I}`
    }, u7.default.createElement(O, null, u7.default.createElement(O, {
      color: "secondaryText"
    }, "└ "), u7.default.createElement(O, {
      color: "warning"
    }, "[Warning]"), u7.default.createElement(O, {
      color: "secondaryText"
    }, " ", W && `[${W}] `, Y.path && Y.path !== "" ? `${Y.path}: ` : "", Y.message)));
  })));
}