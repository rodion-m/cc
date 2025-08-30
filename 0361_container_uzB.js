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