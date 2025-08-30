OTB => {
  Object.defineProperty(OTB, "__esModule", {
    value: true
  });
  OTB.OTLPLogExporter = undefined;
  var uJ5 = fm();
  var mJ5 = um();
  var LTB = I11();
  var dJ5 = NTB();
  class MTB extends uJ5.OTLPExporterBase {
    constructor(A = {}) {
      super(LTB.createOtlpHttpExportDelegate(LTB.convertLegacyHttpOptions(A, "LOGS", "v1/logs", {
        "User-Agent": `OTel-OTLP-Exporter-JavaScript/${dJ5.VERSION}`,
        "Content-Type": "application/x-protobuf"
      }), mJ5.ProtobufLogsSerializer));
    }
  }
  OTB.OTLPLogExporter = MTB;
}