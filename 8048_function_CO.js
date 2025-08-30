function CO({
  permissionResult: A,
  toolType: B
}) {
  let Q = OO5(A?.decisionReason, B);
  if (!Q) {
    return null;
  }
  return Hg1.default.createElement(k, {
    marginBottom: 1,
    flexDirection: "column"
  }, Hg1.default.createElement(O, null, Q.reasonString), Hg1.default.createElement(O, {
    dimColor: true
  }, Q.configString));
}