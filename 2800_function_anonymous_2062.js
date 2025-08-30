SRB => {
  Object.defineProperty(SRB, "__esModule", {
    value: true
  });
  SRB.reconfigureLimits = SRB.loadDefaultConfig = undefined;
  var f11 = g7();
  function zJ5() {
    return {
      forceFlushTimeoutMillis: 30000,
      logRecordLimits: {
        attributeValueLengthLimit: f11.getNumberFromEnv("OTEL_LOGRECORD_ATTRIBUTE_VALUE_LENGTH_LIMIT") ?? Infinity,
        attributeCountLimit: f11.getNumberFromEnv("OTEL_LOGRECORD_ATTRIBUTE_COUNT_LIMIT") ?? 128
      },
      includeTraceContext: true
    };
  }
  SRB.loadDefaultConfig = zJ5;
  function DJ5(A) {
    return {
      attributeCountLimit: A.attributeCountLimit ?? f11.getNumberFromEnv("OTEL_LOGRECORD_ATTRIBUTE_COUNT_LIMIT") ?? f11.getNumberFromEnv("OTEL_ATTRIBUTE_COUNT_LIMIT") ?? 128,
      attributeValueLengthLimit: A.attributeValueLengthLimit ?? f11.getNumberFromEnv("OTEL_LOGRECORD_ATTRIBUTE_VALUE_LENGTH_LIMIT") ?? f11.getNumberFromEnv("OTEL_ATTRIBUTE_VALUE_LENGTH_LIMIT") ?? Infinity
    };
  }
  SRB.reconfigureLimits = DJ5;
}