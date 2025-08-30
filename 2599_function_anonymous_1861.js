HHB => {
  Object.defineProperty(HHB, "__esModule", {
    value: true
  });
  HHB.Meter = undefined;
  var _m = TG1();
  var xm = Hx1();
  var vm = cx();
  class KHB {
    _meterSharedState;
    constructor(A) {
      this._meterSharedState = A;
    }
    createGauge(A, B) {
      let Q = _m.createInstrumentDescriptor(A, vm.InstrumentType.GAUGE, B);
      let Z = this._meterSharedState.registerMetricStorage(Q);
      return new xm.GaugeInstrument(Z, Q);
    }
    createHistogram(A, B) {
      let Q = _m.createInstrumentDescriptor(A, vm.InstrumentType.HISTOGRAM, B);
      let Z = this._meterSharedState.registerMetricStorage(Q);
      return new xm.HistogramInstrument(Z, Q);
    }
    createCounter(A, B) {
      let Q = _m.createInstrumentDescriptor(A, vm.InstrumentType.COUNTER, B);
      let Z = this._meterSharedState.registerMetricStorage(Q);
      return new xm.CounterInstrument(Z, Q);
    }
    createUpDownCounter(A, B) {
      let Q = _m.createInstrumentDescriptor(A, vm.InstrumentType.UP_DOWN_COUNTER, B);
      let Z = this._meterSharedState.registerMetricStorage(Q);
      return new xm.UpDownCounterInstrument(Z, Q);
    }
    createObservableGauge(A, B) {
      let Q = _m.createInstrumentDescriptor(A, vm.InstrumentType.OBSERVABLE_GAUGE, B);
      let Z = this._meterSharedState.registerAsyncMetricStorage(Q);
      return new xm.ObservableGaugeInstrument(Q, Z, this._meterSharedState.observableRegistry);
    }
    createObservableCounter(A, B) {
      let Q = _m.createInstrumentDescriptor(A, vm.InstrumentType.OBSERVABLE_COUNTER, B);
      let Z = this._meterSharedState.registerAsyncMetricStorage(Q);
      return new xm.ObservableCounterInstrument(Q, Z, this._meterSharedState.observableRegistry);
    }
    createObservableUpDownCounter(A, B) {
      let Q = _m.createInstrumentDescriptor(A, vm.InstrumentType.OBSERVABLE_UP_DOWN_COUNTER, B);
      let Z = this._meterSharedState.registerAsyncMetricStorage(Q);
      return new xm.ObservableUpDownCounterInstrument(Q, Z, this._meterSharedState.observableRegistry);
    }
    addBatchObservableCallback(A, B) {
      this._meterSharedState.observableRegistry.addBatchCallback(A, B);
    }
    removeBatchObservableCallback(A, B) {
      this._meterSharedState.observableRegistry.removeBatchCallback(A, B);
    }
  }
  HHB.Meter = KHB;
}