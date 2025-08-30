_TB => {
  Object.defineProperty(_TB, "__esModule", {
    value: true
  });
  _TB.OTLPLogExporter = undefined;
  var yTB = zN0();
  var sJ5 = um();
  var rJ5 = fm();
  class kTB extends rJ5.OTLPExporterBase {
    constructor(A = {}) {
      super(yTB.createOtlpGrpcExportDelegate(yTB.convertLegacyOtlpGrpcOptions(A, "LOGS"), sJ5.ProtobufLogsSerializer, "LogsExportService", "/opentelemetry.proto.collector.logs.v1.LogsService/Export"));
    }
  }
  _TB.OTLPLogExporter = kTB;
}