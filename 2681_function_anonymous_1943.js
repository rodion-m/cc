HEB => {
  Object.defineProperty(HEB, "__esModule", {
    value: true
  });
  HEB.OTLPMetricExporter = undefined;
  var J95 = A$0();
  var X95 = um();
  var F95 = LUB();
  var VEB = I11();
  var V95 = {
    "User-Agent": `OTel-OTLP-Exporter-JavaScript/${F95.VERSION}`
  };
  class KEB extends J95.OTLPMetricExporterBase {
    constructor(A) {
      super(VEB.createOtlpHttpExportDelegate(VEB.convertLegacyHttpOptions(A ?? {}, "METRICS", "v1/metrics", {
        ...V95,
        "Content-Type": "application/json"
      }), X95.JsonMetricsSerializer), A);
    }
  }
  HEB.OTLPMetricExporter = KEB;
}