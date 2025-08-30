LEB => {
  Object.defineProperty(LEB, "__esModule", {
    value: true
  });
  LEB.OTLPMetricExporter = undefined;
  var $95 = kx1();
  var w95 = um();
  var q95 = wEB();
  var qEB = I11();
  class NEB extends $95.OTLPMetricExporterBase {
    constructor(A) {
      super(qEB.createOtlpHttpExportDelegate(qEB.convertLegacyHttpOptions(A ?? {}, "METRICS", "v1/metrics", {
        "User-Agent": `OTel-OTLP-Exporter-JavaScript/${q95.VERSION}`,
        "Content-Type": "application/x-protobuf"
      }), w95.ProtobufMetricsSerializer), A);
    }
  }
  LEB.OTLPMetricExporter = NEB;
}