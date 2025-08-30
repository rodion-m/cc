FHB => {
  Object.defineProperty(FHB, "__esModule", {
    value: true
  });
  FHB.isObservableInstrument = FHB.ObservableUpDownCounterInstrument = FHB.ObservableGaugeInstrument = FHB.ObservableCounterInstrument = FHB.ObservableInstrument = FHB.HistogramInstrument = FHB.GaugeInstrument = FHB.CounterInstrument = FHB.UpDownCounterInstrument = FHB.SyncInstrument = undefined;
  var A11 = F9();
  var f05 = g7();
  class B11 {
    _writableMetricStorage;
    _descriptor;
    constructor(A, B) {
      this._writableMetricStorage = A;
      this._descriptor = B;
    }
    _record(A, B = {}, Q = A11.context.active()) {
      if (typeof A !== "number") {
        A11.diag.warn(`non-number value provided to metric ${this._descriptor.name}: ${A}`);
        return;
      }
      if (this._descriptor.valueType === A11.ValueType.INT && !Number.isInteger(A)) {
        A11.diag.warn(`INT value type cannot accept a floating-point value for ${this._descriptor.name}, ignoring the fractional digits.`);
        A = Math.trunc(A);
        if (!Number.isInteger(A)) {
          return;
        }
      }
      this._writableMetricStorage.record(A, B, Q, f05.millisToHrTime(Date.now()));
    }
  }
  FHB.SyncInstrument = B11;
  class ZHB extends B11 {
    add(A, B, Q) {
      this._record(A, B, Q);
    }
  }
  FHB.UpDownCounterInstrument = ZHB;
  class GHB extends B11 {
    add(A, B, Q) {
      if (A < 0) {
        A11.diag.warn(`negative value provided to counter ${this._descriptor.name}: ${A}`);
        return;
      }
      this._record(A, B, Q);
    }
  }
  FHB.CounterInstrument = GHB;
  class YHB extends B11 {
    record(A, B, Q) {
      this._record(A, B, Q);
    }
  }
  FHB.GaugeInstrument = YHB;
  class IHB extends B11 {
    record(A, B, Q) {
      if (A < 0) {
        A11.diag.warn(`negative value provided to histogram ${this._descriptor.name}: ${A}`);
        return;
      }
      this._record(A, B, Q);
    }
  }
  FHB.HistogramInstrument = IHB;
  class Q11 {
    _observableRegistry;
    _metricStorages;
    _descriptor;
    constructor(A, B, Q) {
      this._observableRegistry = Q;
      this._descriptor = A;
      this._metricStorages = B;
    }
    addCallback(A) {
      this._observableRegistry.addCallback(A, this);
    }
    removeCallback(A) {
      this._observableRegistry.removeCallback(A, this);
    }
  }
  FHB.ObservableInstrument = Q11;
  class WHB extends Q11 {}
  FHB.ObservableCounterInstrument = WHB;
  class JHB extends Q11 {}
  FHB.ObservableGaugeInstrument = JHB;
  class XHB extends Q11 {}
  FHB.ObservableUpDownCounterInstrument = XHB;
  function h05(A) {
    return A instanceof Q11;
  }
  FHB.isObservableInstrument = h05;
}