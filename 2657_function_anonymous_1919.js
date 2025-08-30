sCB => {
  Object.defineProperty(sCB, "__esModule", {
    value: true
  });
  sCB.ProtobufMetricsSerializer = undefined;
  var aCB = Rx1();
  var kB5 = O$0();
  var _B5 = aCB.opentelemetry.proto.collector.metrics.v1.ExportMetricsServiceResponse;
  var xB5 = aCB.opentelemetry.proto.collector.metrics.v1.ExportMetricsServiceRequest;
  sCB.ProtobufMetricsSerializer = {
    serializeRequest: A => {
      let B = kB5.createExportMetricsServiceRequest([A]);
      return xB5.encode(B).finish();
    },
    deserializeResponse: A => {
      return _B5.decode(A);
    }
  };
}