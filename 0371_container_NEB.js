class NEB extends $95.OTLPMetricExporterBase {
    constructor(A) {
      super(qEB.createOtlpHttpExportDelegate(qEB.convertLegacyHttpOptions(A ?? {}, "METRICS", "v1/metrics", {
        "User-Agent": `OTel-OTLP-Exporter-JavaScript/${q95.VERSION}`,
        "Content-Type": "application/x-protobuf"
      }), w95.ProtobufMetricsSerializer), A);
    }
  }