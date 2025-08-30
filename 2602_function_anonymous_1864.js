LHB => {
  Object.defineProperty(LHB, "__esModule", {
    value: true
  });
  LHB.DeltaMetricProcessor = undefined;
  var o05 = vw();
  var mE0 = PG1();
  class NHB {
    _aggregator;
    _activeCollectionStorage = new mE0.AttributeHashMap();
    _cumulativeMemoStorage = new mE0.AttributeHashMap();
    _cardinalityLimit;
    _overflowAttributes = {
      "otel.metric.overflow": true
    };
    _overflowHashCode;
    constructor(A, B) {
      this._aggregator = A;
      this._cardinalityLimit = (B ?? 2000) - 1;
      this._overflowHashCode = o05.hashAttributes(this._overflowAttributes);
    }
    record(A, B, Q, Z) {
      let G = this._activeCollectionStorage.get(B);
      if (!G) {
        if (this._activeCollectionStorage.size >= this._cardinalityLimit) {
          this._activeCollectionStorage.getOrDefault(this._overflowAttributes, () => this._aggregator.createAccumulation(Z))?.record(A);
          return;
        }
        G = this._aggregator.createAccumulation(Z);
        this._activeCollectionStorage.set(B, G);
      }
      G?.record(A);
    }
    batchCumulate(A, B) {
      Array.from(A.entries()).forEach(([Q, Z, G]) => {
        let Y = this._aggregator.createAccumulation(B);
        Y?.record(Z);
        let I = Y;
        if (this._cumulativeMemoStorage.has(Q, G)) {
          let W = this._cumulativeMemoStorage.get(Q, G);
          I = this._aggregator.diff(W, Y);
        } else if (this._cumulativeMemoStorage.size >= this._cardinalityLimit) {
          Q = this._overflowAttributes;
          G = this._overflowHashCode;
          if (this._cumulativeMemoStorage.has(Q, G)) {
            let W = this._cumulativeMemoStorage.get(Q, G);
            I = this._aggregator.diff(W, Y);
          }
        }
        if (this._activeCollectionStorage.has(Q, G)) {
          let W = this._activeCollectionStorage.get(Q, G);
          I = this._aggregator.merge(W, I);
        }
        this._cumulativeMemoStorage.set(Q, Y, G);
        this._activeCollectionStorage.set(Q, I, G);
      });
    }
    collect() {
      let A = this._activeCollectionStorage;
      this._activeCollectionStorage = new mE0.AttributeHashMap();
      return A;
    }
  }
  LHB.DeltaMetricProcessor = NHB;
}