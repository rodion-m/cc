mzB => {
  Object.defineProperty(mzB, "__esModule", {
    value: true
  });
  mzB.View = undefined;
  var cA5 = Cx1();
  var hzB = Dx1();
  var lA5 = _zB();
  var pA5 = fzB();
  var gzB = LG1();
  function iA5(A) {
    return A.instrumentName == null && A.instrumentType == null && A.instrumentUnit == null && A.meterName == null && A.meterVersion == null && A.meterSchemaUrl == null;
  }
  function nA5(A) {
    if (iA5(A)) {
      throw new Error("Cannot create view with no selector arguments supplied");
    }
    if (A.name != null && (A?.instrumentName == null || cA5.PatternPredicate.hasWildcard(A.instrumentName))) {
      throw new Error("Views with a specified name must be declared with an instrument selector that selects at most one instrument per meter.");
    }
  }
  class uzB {
    name;
    description;
    aggregation;
    attributesProcessor;
    instrumentSelector;
    meterSelector;
    aggregationCardinalityLimit;
    constructor(A) {
      nA5(A);
      if (A.attributesProcessors != null) {
        this.attributesProcessor = hzB.createMultiAttributesProcessor(A.attributesProcessors);
      } else {
        this.attributesProcessor = hzB.createNoopAttributesProcessor();
      }
      this.name = A.name;
      this.description = A.description;
      this.aggregation = gzB.toAggregation(A.aggregation ?? {
        type: gzB.AggregationType.DEFAULT
      });
      this.instrumentSelector = new lA5.InstrumentSelector({
        name: A.instrumentName,
        type: A.instrumentType,
        unit: A.instrumentUnit
      });
      this.meterSelector = new pA5.MeterSelector({
        name: A.meterName,
        version: A.meterVersion,
        schemaUrl: A.meterSchemaUrl
      });
      this.aggregationCardinalityLimit = A.aggregationCardinalityLimit;
    }
  }
  mzB.View = uzB;
}