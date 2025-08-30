pzB => {
  Object.defineProperty(pzB, "__esModule", {
    value: true
  });
  pzB.MeterProvider = undefined;
  var Ux1 = F9();
  var aA5 = Kx1();
  var sA5 = qzB();
  var rA5 = OzB();
  var oA5 = czB();
  class lzB {
    _sharedState;
    _shutdown = false;
    constructor(A) {
      this._sharedState = new sA5.MeterProviderSharedState(A?.resource ?? aA5.defaultResource());
      if (A?.views != null && A.views.length > 0) {
        for (let B of A.views) {
          this._sharedState.viewRegistry.addView(new oA5.View(B));
        }
      }
      if (A?.readers != null && A.readers.length > 0) {
        for (let B of A.readers) {
          let Q = new rA5.MetricCollector(this._sharedState, B);
          B.setMetricProducer(Q);
          this._sharedState.metricCollectors.push(Q);
        }
      }
    }
    getMeter(A, B = "", Q = {}) {
      if (this._shutdown) {
        Ux1.diag.warn("A shutdown MeterProvider cannot provide a Meter");
        return Ux1.createNoopMeter();
      }
      return this._sharedState.getMeterSharedState({
        name: A,
        version: B,
        schemaUrl: Q.schemaUrl
      }).meter;
    }
    async shutdown(A) {
      if (this._shutdown) {
        Ux1.diag.warn("shutdown may only be called once per MeterProvider");
        return;
      }
      this._shutdown = true;
      await Promise.all(this._sharedState.metricCollectors.map(B => {
        return B.shutdown(A);
      }));
    }
    async forceFlush(A) {
      if (this._shutdown) {
        Ux1.diag.warn("invalid attempt to force flush after MeterProvider shutdown");
        return;
      }
      await Promise.all(this._sharedState.metricCollectors.map(B => {
        return B.forceFlush(A);
      }));
    }
  }
  pzB.MeterProvider = lzB;
}