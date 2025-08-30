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