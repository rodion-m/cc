HUB => {
  Object.defineProperty(HUB, "__esModule", {
    value: true
  });
  HUB.JsonMetricsSerializer = undefined;
  var tB5 = O$0();
  HUB.JsonMetricsSerializer = {
    serializeRequest: A => {
      let B = tB5.createExportMetricsServiceRequest([A], {
        useLongBits: false
      });
      return new TextEncoder().encode(JSON.stringify(B));
    },
    deserializeResponse: A => {
      return JSON.parse(new TextDecoder().decode(A));
    }
  };
}