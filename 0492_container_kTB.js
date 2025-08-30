class kTB extends rJ5.OTLPExporterBase {
    constructor(A = {}) {
      super(yTB.createOtlpGrpcExportDelegate(yTB.convertLegacyOtlpGrpcOptions(A, "LOGS"), sJ5.ProtobufLogsSerializer, "LogsExportService", "/opentelemetry.proto.collector.logs.v1.LogsService/Export"));
    }
  }