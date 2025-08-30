function T01({
  onPress: A
}) {
  s0((B, Q) => {
    if (Q.return) {
      A();
    } else if (Q.escape) {
      C5(1);
    }
  });
  return vB.default.createElement(O, null, "Press ", vB.default.createElement(O, {
    bold: true
  }, "Enter"), " to continue or ", vB.default.createElement(O, {
    bold: true
  }, "Esc"), " to exit");
}