class MTB extends uJ5.OTLPExporterBase {
    constructor(A = {}) {
      super(LTB.createOtlpHttpExportDelegate(LTB.convertLegacyHttpOptions(A, "LOGS", "v1/logs", {
        "User-Agent": `OTel-OTLP-Exporter-JavaScript/${dJ5.VERSION}`,
        "Content-Type": "application/x-protobuf"
      }), mJ5.ProtobufLogsSerializer));
    }
  }