ZFB => {
  Object.defineProperty(ZFB, "__esModule", {
    value: true
  });
  ZFB.getRPCMetadata = ZFB.deleteRPCMetadata = ZFB.setRPCMetadata = ZFB.RPCType = undefined;
  var He6 = F9();
  var CE0 = He6.createContextKey("OpenTelemetry SDK Context Key RPC_METADATA");
  var ze6;
  (function (A) {
    A.HTTP = "http";
  })(ze6 = ZFB.RPCType ||= {});
  function De6(A, B) {
    return A.setValue(CE0, B);
  }
  ZFB.setRPCMetadata = De6;
  function Ce6(A) {
    return A.deleteValue(CE0);
  }
  ZFB.deleteRPCMetadata = Ce6;
  function Ue6(A) {
    return A.getValue(CE0);
  }
  ZFB.getRPCMetadata = Ue6;
}