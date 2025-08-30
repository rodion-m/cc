function xN5(A) {
  if (A.length === 0) {
    return null;
  }
  let B = A[A.length - 1];
  if (!B) {
    return null;
  }
  return RF.default.createElement(jA, null, RF.default.createElement(O, {
    dimColor: true
  }, "Running hook ", RF.default.createElement(O, {
    bold: true
  }, B.data.hookName), "..."));
}