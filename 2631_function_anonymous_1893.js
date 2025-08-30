ODB => {
  Object.defineProperty(ODB, "__esModule", {
    value: true
  });
  ODB.OTLPMetricExporterBase = ODB.LowMemoryTemporalitySelector = ODB.DeltaTemporalitySelector = ODB.CumulativeTemporalitySelector = undefined;
  var j25 = g7();
  var zI = nx();
  var LDB = aE0();
  var y25 = fm();
  var k25 = F9();
  var _25 = () => zI.AggregationTemporality.CUMULATIVE;
  ODB.CumulativeTemporalitySelector = _25;
  var x25 = A => {
    switch (A) {
      case zI.InstrumentType.COUNTER:
      case zI.InstrumentType.OBSERVABLE_COUNTER:
      case zI.InstrumentType.GAUGE:
      case zI.InstrumentType.HISTOGRAM:
      case zI.InstrumentType.OBSERVABLE_GAUGE:
        return zI.AggregationTemporality.DELTA;
      case zI.InstrumentType.UP_DOWN_COUNTER:
      case zI.InstrumentType.OBSERVABLE_UP_DOWN_COUNTER:
        return zI.AggregationTemporality.CUMULATIVE;
    }
  };
  ODB.DeltaTemporalitySelector = x25;
  var v25 = A => {
    switch (A) {
      case zI.InstrumentType.COUNTER:
      case zI.InstrumentType.HISTOGRAM:
        return zI.AggregationTemporality.DELTA;
      case zI.InstrumentType.GAUGE:
      case zI.InstrumentType.UP_DOWN_COUNTER:
      case zI.InstrumentType.OBSERVABLE_UP_DOWN_COUNTER:
      case zI.InstrumentType.OBSERVABLE_COUNTER:
      case zI.InstrumentType.OBSERVABLE_GAUGE:
        return zI.AggregationTemporality.CUMULATIVE;
    }
  };
  ODB.LowMemoryTemporalitySelector = v25;
  function b25() {
    let A = (j25.getStringFromEnv("OTEL_EXPORTER_OTLP_METRICS_TEMPORALITY_PREFERENCE") ?? "cumulative").toLowerCase();
    if (A === "cumulative") {
      return ODB.CumulativeTemporalitySelector;
    }
    if (A === "delta") {
      return ODB.DeltaTemporalitySelector;
    }
    if (A === "lowmemory") {
      return ODB.LowMemoryTemporalitySelector;
    }
    k25.diag.warn(`OTEL_EXPORTER_OTLP_METRICS_TEMPORALITY_PREFERENCE is set to '${A}', but only 'cumulative' and 'delta' are allowed. Using default ('cumulative') instead.`);
    return ODB.CumulativeTemporalitySelector;
  }
  function f25(A) {
    if (A != null) {
      if (A === LDB.AggregationTemporalityPreference.DELTA) {
        return ODB.DeltaTemporalitySelector;
      } else if (A === LDB.AggregationTemporalityPreference.LOWMEMORY) {
        return ODB.LowMemoryTemporalitySelector;
      }
      return ODB.CumulativeTemporalitySelector;
    }
    return b25();
  }
  var h25 = Object.freeze({
    type: zI.AggregationType.DEFAULT
  });
  function g25(A) {
    return A?.aggregationPreference ?? (() => h25);
  }
  class MDB extends y25.OTLPExporterBase {
    _aggregationTemporalitySelector;
    _aggregationSelector;
    constructor(A, B) {
      super(A);
      this._aggregationSelector = g25(B);
      this._aggregationTemporalitySelector = f25(B?.temporalityPreference);
    }
    selectAggregation(A) {
      return this._aggregationSelector(A);
    }
    selectAggregationTemporality(A) {
      return this._aggregationTemporalitySelector(A);
    }
  }
  ODB.OTLPMetricExporterBase = MDB;
}