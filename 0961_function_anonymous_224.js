uc0 => {
  Object.defineProperty(uc0, "__esModule", {
    value: true
  });
  var fc0 = JR();
  var KEQ = bc0();
  var hc0 = "MetricsAggregator";
  var HEQ = () => {
    return {
      name: hc0,
      setupOnce() {},
      setup(A) {
        A.metricsAggregator = new KEQ.BrowserMetricsAggregator(A);
      }
    };
  };
  var gc0 = fc0.defineIntegration(HEQ);
  var zEQ = fc0.convertIntegrationFnToClass(hc0, gc0);
  uc0.MetricsAggregator = zEQ;
  uc0.metricsAggregatorIntegration = gc0;
}