function AO0(A) {
  let B = ZO();
  let Q = I2(() => A.onDone(false, B));
  return QJ.createElement(k, {
    flexDirection: "column"
  }, QJ.createElement(vv, {
    onDone: () => A.onDone(true, B),
    startingMessage: A.startingMessage
  }), QJ.createElement(k, {
    marginLeft: 3
  }, QJ.createElement(O, {
    dimColor: true
  }, Q.pending ? QJ.createElement(QJ.Fragment, null, "Press ", Q.keyName, " again to exit") : "")));
}