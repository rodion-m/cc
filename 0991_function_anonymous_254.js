Pp0 => {
  Object.defineProperty(Pp0, "__esModule", {
    value: true
  });
  function OLQ(A) {
    return typeof A === "number" && isFinite(A);
  }
  function RLQ(A, {
    startTimestamp: B,
    ...Q
  }) {
    if (B && A.startTimestamp > B) {
      A.startTimestamp = B;
    }
    return A.startChild({
      startTimestamp: B,
      ...Q
    });
  }
  Pp0._startChild = RLQ;
  Pp0.isMeasurementValue = OLQ;
}