class KEB extends J95.OTLPMetricExporterBase {
    constructor(A) {
      super(VEB.createOtlpHttpExportDelegate(VEB.convertLegacyHttpOptions(A ?? {}, "METRICS", "v1/metrics", {
        ...V95,
        "Content-Type": "application/json"
      }), X95.JsonMetricsSerializer), A);
    }
  }