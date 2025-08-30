r4B => {
  Object.defineProperty(r4B, "__esModule", {
    value: true
  });
  r4B.getSpanContext = r4B.setSpanContext = r4B.deleteSpan = r4B.setSpan = r4B.getActiveSpan = r4B.getSpan = undefined;
  var zh6 = FG1();
  var Dh6 = f_1();
  var Ch6 = KG1();
  var KU0 = zh6.createContextKey("OpenTelemetry Context Key SPAN");
  function HU0(A) {
    return A.getValue(KU0) || undefined;
  }
  r4B.getSpan = HU0;
  function Uh6() {
    return HU0(Ch6.ContextAPI.getInstance().active());
  }
  r4B.getActiveSpan = Uh6;
  function s4B(A, B) {
    return A.setValue(KU0, B);
  }
  r4B.setSpan = s4B;
  function Eh6(A) {
    return A.deleteValue(KU0);
  }
  r4B.deleteSpan = Eh6;
  function $h6(A, B) {
    return s4B(A, new Dh6.NonRecordingSpan(B));
  }
  r4B.setSpanContext = $h6;
  function wh6(A) {
    var B;
    if ((B = HU0(A)) === null || B === undefined) {
      return undefined;
    } else {
      return B.spanContext();
    }
  }
  r4B.getSpanContext = wh6;
}