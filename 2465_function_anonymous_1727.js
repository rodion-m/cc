w4B => {
  Object.defineProperty(w4B, "__esModule", {
    value: true
  });
  w4B.createNoopMeter = w4B.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC = w4B.NOOP_OBSERVABLE_GAUGE_METRIC = w4B.NOOP_OBSERVABLE_COUNTER_METRIC = w4B.NOOP_UP_DOWN_COUNTER_METRIC = w4B.NOOP_HISTOGRAM_METRIC = w4B.NOOP_GAUGE_METRIC = w4B.NOOP_COUNTER_METRIC = w4B.NOOP_METER = w4B.NoopObservableUpDownCounterMetric = w4B.NoopObservableGaugeMetric = w4B.NoopObservableCounterMetric = w4B.NoopObservableMetric = w4B.NoopHistogramMetric = w4B.NoopGaugeMetric = w4B.NoopUpDownCounterMetric = w4B.NoopCounterMetric = w4B.NoopMetric = w4B.NoopMeter = undefined;
  class rC0 {
    constructor() {}
    createGauge(A, B) {
      return w4B.NOOP_GAUGE_METRIC;
    }
    createHistogram(A, B) {
      return w4B.NOOP_HISTOGRAM_METRIC;
    }
    createCounter(A, B) {
      return w4B.NOOP_COUNTER_METRIC;
    }
    createUpDownCounter(A, B) {
      return w4B.NOOP_UP_DOWN_COUNTER_METRIC;
    }
    createObservableGauge(A, B) {
      return w4B.NOOP_OBSERVABLE_GAUGE_METRIC;
    }
    createObservableCounter(A, B) {
      return w4B.NOOP_OBSERVABLE_COUNTER_METRIC;
    }
    createObservableUpDownCounter(A, B) {
      return w4B.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC;
    }
    addBatchObservableCallback(A, B) {}
    removeBatchObservableCallback(A) {}
  }
  w4B.NoopMeter = rC0;
  class pe {}
  w4B.NoopMetric = pe;
  class oC0 extends pe {
    add(A, B) {}
  }
  w4B.NoopCounterMetric = oC0;
  class tC0 extends pe {
    add(A, B) {}
  }
  w4B.NoopUpDownCounterMetric = tC0;
  class eC0 extends pe {
    record(A, B) {}
  }
  w4B.NoopGaugeMetric = eC0;
  class AU0 extends pe {
    record(A, B) {}
  }
  w4B.NoopHistogramMetric = AU0;
  class VG1 {
    addCallback(A) {}
    removeCallback(A) {}
  }
  w4B.NoopObservableMetric = VG1;
  class BU0 extends VG1 {}
  w4B.NoopObservableCounterMetric = BU0;
  class QU0 extends VG1 {}
  w4B.NoopObservableGaugeMetric = QU0;
  class ZU0 extends VG1 {}
  w4B.NoopObservableUpDownCounterMetric = ZU0;
  w4B.NOOP_METER = new rC0();
  w4B.NOOP_COUNTER_METRIC = new oC0();
  w4B.NOOP_GAUGE_METRIC = new eC0();
  w4B.NOOP_HISTOGRAM_METRIC = new AU0();
  w4B.NOOP_UP_DOWN_COUNTER_METRIC = new tC0();
  w4B.NOOP_OBSERVABLE_COUNTER_METRIC = new BU0();
  w4B.NOOP_OBSERVABLE_GAUGE_METRIC = new QU0();
  w4B.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC = new ZU0();
  function sf6() {
    return w4B.NOOP_METER;
  }
  w4B.createNoopMeter = sf6;
}