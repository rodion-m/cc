YUB => {
  Object.defineProperty(YUB, "__esModule", {
    value: true
  });
  YUB.ProtobufTraceSerializer = undefined;
  var GUB = Rx1();
  var lB5 = T$0();
  var pB5 = GUB.opentelemetry.proto.collector.trace.v1.ExportTraceServiceResponse;
  var iB5 = GUB.opentelemetry.proto.collector.trace.v1.ExportTraceServiceRequest;
  YUB.ProtobufTraceSerializer = {
    serializeRequest: A => {
      let B = lB5.createExportTraceServiceRequest(A);
      return iB5.encode(B).finish();
    },
    deserializeResponse: A => {
      return pB5.decode(A);
    }
  };
}