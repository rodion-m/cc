function BuB({
  param: {
    text: A
  },
  addMargin: B
}) {
  let Q = T4(A, "user-memory-input");
  if (!Q) {
    return null;
  }
  return VD.createElement(k, {
    flexDirection: "column",
    marginTop: B ? 1 : 0,
    width: "100%"
  }, VD.createElement(k, null, VD.createElement(O, {
    color: "remember"
  }, "#"), VD.createElement(O, {
    color: "remember"
  }, " ", Q)), VD.createElement(jA, {
    height: 1
  }, VD.createElement(O, {
    dimColor: true
  }, fN5())));
}