OHB => {
  Object.defineProperty(OHB, "__esModule", {
    value: true
  });
  OHB.TemporalMetricProcessor = undefined;
  var t05 = d_1();
  var e05 = PG1();
  class SG1 {
    _aggregator;
    _unreportedAccumulations = new Map();
    _reportHistory = new Map();
    constructor(A, B) {
      this._aggregator = A;
      B.forEach(Q => {
        this._unreportedAccumulations.set(Q, []);
      });
    }
    buildMetrics(A, B, Q, Z) {
      this._stashAccumulations(Q);
      let G = this._getMergedUnreportedAccumulations(A);
      let Y = G;
      let I;
      if (this._reportHistory.has(A)) {
        let J = this._reportHistory.get(A);
        let X = J.collectionTime;
        I = J.aggregationTemporality;
        if (I === t05.AggregationTemporality.CUMULATIVE) {
          Y = SG1.merge(J.accumulations, G, this._aggregator);
        } else {
          Y = SG1.calibrateStartTime(J.accumulations, G, X);
        }
      } else {
        I = A.selectAggregationTemporality(B.type);
      }
      this._reportHistory.set(A, {
        accumulations: Y,
        collectionTime: Z,
        aggregationTemporality: I
      });
      let W = AA5(Y);
      if (W.length === 0) {
        return;
      }
      return this._aggregator.toMetricData(B, I, W, Z);
    }
    _stashAccumulations(A) {
      let B = this._unreportedAccumulations.keys();
      for (let Q of B) {
        let Z = this._unreportedAccumulations.get(Q);
        if (Z === undefined) {
          Z = [];
          this._unreportedAccumulations.set(Q, Z);
        }
        Z.push(A);
      }
    }
    _getMergedUnreportedAccumulations(A) {
      let B = new e05.AttributeHashMap();
      let Q = this._unreportedAccumulations.get(A);
      this._unreportedAccumulations.set(A, []);
      if (Q === undefined) {
        return B;
      }
      for (let Z of Q) {
        B = SG1.merge(B, Z, this._aggregator);
      }
      return B;
    }
    static merge(A, B, Q) {
      let Z = A;
      let G = B.entries();
      let Y = G.next();
      while (Y.done !== true) {
        let [I, W, J] = Y.value;
        if (A.has(I, J)) {
          let X = A.get(I, J);
          let F = Q.merge(X, W);
          Z.set(I, F, J);
        } else {
          Z.set(I, W, J);
        }
        Y = G.next();
      }
      return Z;
    }
    static calibrateStartTime(A, B, Q) {
      for (let [Z, G] of A.keys()) {
        B.get(Z, G)?.setStartTime(Q);
      }
      return B;
    }
  }
  OHB.TemporalMetricProcessor = SG1;
  function AA5(A) {
    return Array.from(A.entries());
  }
}