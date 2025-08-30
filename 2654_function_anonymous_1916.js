fCB => {
  Object.defineProperty(fCB, "__esModule", {
    value: true
  });
  fCB.ProtobufLogsSerializer = undefined;
  var bCB = Rx1();
  var EB5 = L$0();
  var $B5 = bCB.opentelemetry.proto.collector.logs.v1.ExportLogsServiceResponse;
  var wB5 = bCB.opentelemetry.proto.collector.logs.v1.ExportLogsServiceRequest;
  fCB.ProtobufLogsSerializer = {
    serializeRequest: A => {
      let B = EB5.createExportLogsServiceRequest(A);
      return wB5.encode(B).finish();
    },
    deserializeResponse: A => {
      return $B5.decode(A);
    }
  };
}