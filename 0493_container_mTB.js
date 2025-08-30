class mTB extends eJ5.OTLPExporterBase {
    constructor(A = {}) {
      super(uTB.createOtlpHttpExportDelegate(uTB.convertLegacyHttpOptions(A, "LOGS", "v1/logs", {
        "User-Agent": `OTel-OTLP-Exporter-JavaScript/${BX5.VERSION}`,
        "Content-Type": "application/json"
      }), AX5.JsonLogsSerializer));
    }
  }