XUB => {
  Object.defineProperty(XUB, "__esModule", {
    value: true
  });
  XUB.JsonLogsSerializer = undefined;
  var sB5 = L$0();
  XUB.JsonLogsSerializer = {
    serializeRequest: A => {
      let B = sB5.createExportLogsServiceRequest(A, {
        useHex: true,
        useLongBits: false
      });
      return new TextEncoder().encode(JSON.stringify(B));
    },
    deserializeResponse: A => {
      return JSON.parse(new TextDecoder().decode(A));
    }
  };
}