d6B => {
  Object.defineProperty(d6B, "__esModule", {
    value: true
  });
  d6B.NOOP_METER_PROVIDER = d6B.NoopMeterProvider = undefined;
  var Yg6 = GU0();
  class OU0 {
    getMeter(A, B, Q) {
      return Yg6.NOOP_METER;
    }
  }
  d6B.NoopMeterProvider = OU0;
  d6B.NOOP_METER_PROVIDER = new OU0();
}