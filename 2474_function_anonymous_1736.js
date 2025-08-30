B6B => {
  Object.defineProperty(B6B, "__esModule", {
    value: true
  });
  B6B.wrapSpanContext = B6B.isSpanContextValid = B6B.isValidSpanId = B6B.isValidTraceId = undefined;
  var t4B = b_1();
  var Rh6 = f_1();
  var Th6 = /^([0-9a-f]{32})$/i;
  var Ph6 = /^[0-9a-f]{16}$/i;
  function e4B(A) {
    return Th6.test(A) && A !== t4B.INVALID_TRACEID;
  }
  B6B.isValidTraceId = e4B;
  function A6B(A) {
    return Ph6.test(A) && A !== t4B.INVALID_SPANID;
  }
  B6B.isValidSpanId = A6B;
  function Sh6(A) {
    return e4B(A.traceId) && A6B(A.spanId);
  }
  B6B.isSpanContextValid = Sh6;
  function jh6(A) {
    return new Rh6.NonRecordingSpan(A);
  }
  B6B.wrapSpanContext = jh6;
}