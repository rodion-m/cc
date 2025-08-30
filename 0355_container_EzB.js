class EzB {
    resource;
    viewRegistry = new fA5.ViewRegistry();
    metricCollectors = [];
    meterSharedStates = new Map();
    constructor(A) {
      this.resource = A;
    }
    getMeterSharedState(A) {
      let B = bA5.instrumentationScopeId(A);
      let Q = this.meterSharedStates.get(B);
      if (Q == null) {
        Q = new hA5.MeterSharedState(this, A);
        this.meterSharedStates.set(B, Q);
      }
      return Q;
    }
    selectAggregations(A) {
      let B = [];
      for (let Q of this.metricCollectors) {
        B.push([Q, gA5.toAggregation(Q.selectAggregation(A))]);
      }
      return B;
    }
  }