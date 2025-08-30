$zB => {
  Object.defineProperty($zB, "__esModule", {
    value: true
  });
  $zB.MeterProviderSharedState = undefined;
  var bA5 = vw();
  var fA5 = tKB();
  var hA5 = UzB();
  var gA5 = LG1();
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
  $zB.MeterProviderSharedState = EzB;
}