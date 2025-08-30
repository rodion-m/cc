DzB => {
  Object.defineProperty(DzB, "__esModule", {
    value: true
  });
  DzB.MeterSharedState = undefined;
  var TA5 = TG1();
  var PA5 = DHB();
  var SA5 = vw();
  var jA5 = jHB();
  var yA5 = mHB();
  var kA5 = pHB();
  var _A5 = ZzB();
  var xA5 = WzB();
  var vA5 = Dx1();
  class zzB {
    _meterProviderSharedState;
    _instrumentationScope;
    metricStorageRegistry = new yA5.MetricStorageRegistry();
    observableRegistry = new _A5.ObservableRegistry();
    meter;
    constructor(A, B) {
      this._meterProviderSharedState = A;
      this._instrumentationScope = B;
      this.meter = new PA5.Meter(this);
    }
    registerMetricStorage(A) {
      let B = this._registerMetricStorage(A, xA5.SyncMetricStorage);
      if (B.length === 1) {
        return B[0];
      }
      return new kA5.MultiMetricStorage(B);
    }
    registerAsyncMetricStorage(A) {
      return this._registerMetricStorage(A, jA5.AsyncMetricStorage);
    }
    async collect(A, B, Q) {
      let Z = await this.observableRegistry.observe(B, Q?.timeoutMillis);
      let G = this.metricStorageRegistry.getStorages(A);
      if (G.length === 0) {
        return null;
      }
      let Y = G.map(I => {
        return I.collect(A, B);
      }).filter(SA5.isNotNullish);
      if (Y.length === 0) {
        return {
          errors: Z
        };
      }
      return {
        scopeMetrics: {
          scope: this._instrumentationScope,
          metrics: Y
        },
        errors: Z
      };
    }
    _registerMetricStorage(A, B) {
      let Z = this._meterProviderSharedState.viewRegistry.findViews(A, this._instrumentationScope).map(G => {
        let Y = TA5.createInstrumentDescriptorWithView(G, A);
        let I = this.metricStorageRegistry.findOrUpdateCompatibleStorage(Y);
        if (I != null) {
          return I;
        }
        let W = G.aggregation.createAggregator(Y);
        let J = new B(Y, W, G.attributesProcessor, this._meterProviderSharedState.metricCollectors, G.aggregationCardinalityLimit);
        this.metricStorageRegistry.register(J);
        return J;
      });
      if (Z.length === 0) {
        let Y = this._meterProviderSharedState.selectAggregations(A.type).map(([I, W]) => {
          let J = this.metricStorageRegistry.findOrUpdateCompatibleCollectorStorage(I, A);
          if (J != null) {
            return J;
          }
          let X = W.createAggregator(A);
          let F = I.selectCardinalityLimit(A.type);
          let V = new B(A, X, vA5.createNoopAttributesProcessor(), [I], F);
          this.metricStorageRegistry.registerForCollector(I, V);
          return V;
        });
        Z = Z.concat(Y);
      }
      return Z;
    }
  }
  DzB.MeterSharedState = zzB;
}