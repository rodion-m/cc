class NG1 {
    static MONOTONIC_INSTANCE = new Pm.SumAggregator(true);
    static NON_MONOTONIC_INSTANCE = new Pm.SumAggregator(false);
    createAggregator(A) {
      switch (A.type) {
        case PM.InstrumentType.COUNTER:
        case PM.InstrumentType.OBSERVABLE_COUNTER:
        case PM.InstrumentType.HISTOGRAM:
          return NG1.MONOTONIC_INSTANCE;
        default:
          return NG1.NON_MONOTONIC_INSTANCE;
      }
    }
  }