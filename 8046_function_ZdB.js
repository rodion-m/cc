function ZdB({
  permissionResult: A
}) {
  let B = A.decisionReason;
  let Q = "suggestions" in A ? A.suggestions : undefined;
  let Z = 10;
  return B9.default.createElement(k, {
    flexDirection: "column"
  }, B9.default.createElement(k, {
    flexDirection: "row"
  }, B9.default.createElement(k, {
    justifyContent: "flex-end",
    minWidth: 10
  }, B9.default.createElement(O, {
    dimColor: true
  }, "Behavior ")), B9.default.createElement(O, null, A.behavior)), A.behavior !== "allow" && B9.default.createElement(k, {
    flexDirection: "row"
  }, B9.default.createElement(k, {
    justifyContent: "flex-end",
    minWidth: 10
  }, B9.default.createElement(O, {
    dimColor: true
  }, "Message ")), B9.default.createElement(O, null, A.message)), B9.default.createElement(k, {
    flexDirection: "row"
  }, B9.default.createElement(k, {
    justifyContent: "flex-end",
    minWidth: 10
  }, B9.default.createElement(O, {
    dimColor: true
  }, "Reason ")), B === undefined ? B9.default.createElement(O, null, "undefined") : B9.default.createElement(qO5, {
    decisionReason: B
  })), B9.default.createElement(MO5, {
    suggestions: Q,
    width: 10
  }));
}