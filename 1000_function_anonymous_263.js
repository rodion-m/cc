Di0 => {
  Object.defineProperty(Di0, "__esModule", {
    value: true
  });
  var kOQ = Ip1();
  var _OQ = EA();
  function xOQ() {
    let A = kOQ.lazyLoadedNodePerformanceMonitoringIntegrations.map(B => {
      try {
        return B();
      } catch (Q) {
        return;
      }
    }).filter(B => !!B);
    if (A.length === 0) {
      _OQ.logger.warn("Performance monitoring integrations could not be automatically loaded.");
    }
    return A.filter(B => !!B.loadDependency());
  }
  Di0.autoDiscoverNodePerformanceMonitoringIntegrations = xOQ;
}