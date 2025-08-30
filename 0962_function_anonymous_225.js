rc0 => {
  Object.defineProperty(rc0, "__esModule", {
    value: true
  });
  var dc0 = EA();
  var cc0 = pY();
  var lc0 = eD();
  var UEQ = DK();
  var HV1 = QB1();
  var pc0 = mc0();
  function zV1(A, B, Q, Z = {}) {
    let G = lc0.getClient();
    let Y = lc0.getCurrentScope();
    if (G) {
      if (!G.metricsAggregator) {
        if (cc0.DEBUG_BUILD) {
          dc0.logger.warn("No metrics aggregator enabled. Please add the MetricsAggregator integration to use metrics APIs");
        }
        return;
      }
      let {
        unit: I,
        tags: W,
        timestamp: J
      } = Z;
      let {
        release: X,
        environment: F
      } = G.getOptions();
      let V = Y.getTransaction();
      let K = {};
      if (X) {
        K.release = X;
      }
      if (F) {
        K.environment = F;
      }
      if (V) {
        K.transaction = UEQ.spanToJSON(V).description || "";
      }
      if (cc0.DEBUG_BUILD) {
        dc0.logger.log(`Adding value of ${Q} to ${A} metric ${B}`);
      }
      G.metricsAggregator.add(A, B, Q, I, {
        ...K,
        ...W
      }, J);
    }
  }
  function ic0(A, B = 1, Q) {
    zV1(HV1.COUNTER_METRIC_TYPE, A, B, Q);
  }
  function nc0(A, B, Q) {
    zV1(HV1.DISTRIBUTION_METRIC_TYPE, A, B, Q);
  }
  function ac0(A, B, Q) {
    zV1(HV1.SET_METRIC_TYPE, A, B, Q);
  }
  function sc0(A, B, Q) {
    zV1(HV1.GAUGE_METRIC_TYPE, A, B, Q);
  }
  var EEQ = {
    increment: ic0,
    distribution: nc0,
    set: ac0,
    gauge: sc0,
    MetricsAggregator: pc0.MetricsAggregator,
    metricsAggregatorIntegration: pc0.metricsAggregatorIntegration
  };
  rc0.distribution = nc0;
  rc0.gauge = sc0;
  rc0.increment = ic0;
  rc0.metrics = EEQ;
  rc0.set = ac0;
}