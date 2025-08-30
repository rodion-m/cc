Y8B => {
  Object.defineProperty(Y8B, "__esModule", {
    value: true
  });
  Y8B.DataPointType = Y8B.InstrumentType = undefined;
  var Gu6;
  (function (A) {
    A.COUNTER = "COUNTER";
    A.GAUGE = "GAUGE";
    A.HISTOGRAM = "HISTOGRAM";
    A.UP_DOWN_COUNTER = "UP_DOWN_COUNTER";
    A.OBSERVABLE_COUNTER = "OBSERVABLE_COUNTER";
    A.OBSERVABLE_GAUGE = "OBSERVABLE_GAUGE";
    A.OBSERVABLE_UP_DOWN_COUNTER = "OBSERVABLE_UP_DOWN_COUNTER";
  })(Gu6 = Y8B.InstrumentType ||= {});
  var Yu6;
  (function (A) {
    A[A.HISTOGRAM = 0] = "HISTOGRAM";
    A[A.EXPONENTIAL_HISTOGRAM = 1] = "EXPONENTIAL_HISTOGRAM";
    A[A.GAUGE = 2] = "GAUGE";
    A[A.SUM = 3] = "SUM";
  })(Yu6 = Y8B.DataPointType ||= {});
}