dTB => {
  Object.defineProperty(dTB, "__esModule", {
    value: true
  });
  dTB.OTLPLogExporter = undefined;
  var eJ5 = fm();
  var AX5 = um();
  var BX5 = gTB();
  var uTB = I11();
  class mTB extends eJ5.OTLPExporterBase {
    constructor(A = {}) {
      super(uTB.createOtlpHttpExportDelegate(uTB.convertLegacyHttpOptions(A, "LOGS", "v1/logs", {
        "User-Agent": `OTel-OTLP-Exporter-JavaScript/${BX5.VERSION}`,
        "Content-Type": "application/json"
      }), AX5.JsonLogsSerializer));
    }
  }
  dTB.OTLPLogExporter = mTB;
}