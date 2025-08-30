s8B => {
  Object.defineProperty(s8B, "__esModule", {
    value: true
  });
  s8B.isTracingSuppressed = s8B.unsuppressTracing = s8B.suppressTracing = undefined;
  var Qm6 = F9();
  var BE0 = Qm6.createContextKey("OpenTelemetry SDK Context Key SUPPRESS_TRACING");
  function Zm6(A) {
    return A.setValue(BE0, true);
  }
  s8B.suppressTracing = Zm6;
  function Gm6(A) {
    return A.deleteValue(BE0);
  }
  s8B.unsuppressTracing = Gm6;
  function Ym6(A) {
    return A.getValue(BE0) === true;
  }
  s8B.isTracingSuppressed = Ym6;
}