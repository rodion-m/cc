rl0 => {
  Object.defineProperty(rl0, "__esModule", {
    value: true
  });
  var sl0 = eH();
  var eqQ = il0();
  var ANQ = TV1();
  var BNQ = XB1();
  var QNQ = (A, B) => {
    let Q = BNQ.getNavigationEntry();
    let Z = "navigate";
    if (Q) {
      if (sl0.WINDOW.document && sl0.WINDOW.document.prerendering || ANQ.getActivationStart() > 0) {
        Z = "prerender";
      } else {
        Z = Q.type.replace(/_/g, "-");
      }
    }
    return {
      name: A,
      value: typeof B === "undefined" ? -1 : B,
      rating: "good",
      delta: 0,
      entries: [],
      id: eqQ.generateUniqueID(),
      navigationType: Z
    };
  };
  rl0.initMetric = QNQ;
}