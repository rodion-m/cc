ol0 => {
  Object.defineProperty(ol0, "__esModule", {
    value: true
  });
  var GNQ = (A, B, Q) => {
    try {
      if (PerformanceObserver.supportedEntryTypes.includes(A)) {
        let Z = new PerformanceObserver(G => {
          B(G.getEntries());
        });
        Z.observe(Object.assign({
          type: A,
          buffered: true
        }, Q || {}));
        return Z;
      }
    } catch (Z) {}
    return;
  };
  ol0.observe = GNQ;
}