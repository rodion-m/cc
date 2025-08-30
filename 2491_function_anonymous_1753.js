Z5B => {
  Object.defineProperty(Z5B, "__esModule", {
    value: true
  });
  Z5B.deleteBaggage = Z5B.setBaggage = Z5B.getActiveBaggage = Z5B.getBaggage = undefined;
  var Xg6 = KG1();
  var Fg6 = FG1();
  var SU0 = Fg6.createContextKey("OpenTelemetry Baggage Key");
  function Q5B(A) {
    return A.getValue(SU0) || undefined;
  }
  Z5B.getBaggage = Q5B;
  function Vg6() {
    return Q5B(Xg6.ContextAPI.getInstance().active());
  }
  Z5B.getActiveBaggage = Vg6;
  function Kg6(A, B) {
    return A.setValue(SU0, B);
  }
  Z5B.setBaggage = Kg6;
  function Hg6(A) {
    return A.deleteValue(SU0);
  }
  Z5B.deleteBaggage = Hg6;
}