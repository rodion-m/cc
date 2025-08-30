XRB => {
  Object.defineProperty(XRB, "__esModule", {
    value: true
  });
  XRB.OTLPMetricExporter = undefined;
  var aW5 = kx1();
  var WRB = zN0();
  var sW5 = um();
  class JRB extends aW5.OTLPMetricExporterBase {
    constructor(A) {
      super(WRB.createOtlpGrpcExportDelegate(WRB.convertLegacyOtlpGrpcOptions(A ?? {}, "METRICS"), sW5.ProtobufMetricsSerializer, "MetricsExportService", "/opentelemetry.proto.collector.metrics.v1.MetricsService/Export"), A);
    }
  }
  XRB.OTLPMetricExporter = JRB;
}