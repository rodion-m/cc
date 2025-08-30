class JRB extends aW5.OTLPMetricExporterBase {
    constructor(A) {
      super(WRB.createOtlpGrpcExportDelegate(WRB.convertLegacyOtlpGrpcOptions(A ?? {}, "METRICS"), sW5.ProtobufMetricsSerializer, "MetricsExportService", "/opentelemetry.proto.collector.metrics.v1.MetricsService/Export"), A);
    }
  }