UUB => {
  Object.defineProperty(UUB, "__esModule", {
    value: true
  });
  UUB.JsonTraceSerializer = undefined;
  var BQ5 = T$0();
  UUB.JsonTraceSerializer = {
    serializeRequest: A => {
      let B = BQ5.createExportTraceServiceRequest(A, {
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