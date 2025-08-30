Iu0 => {
  Object.defineProperty(Iu0, "__esModule", {
    value: true
  });
  var ZIQ = _c1();
  var GIQ = Pc1();
  function YIQ(A, B, Q) {
    let Z = [{
      type: "client_report"
    }, {
      timestamp: Q || GIQ.dateTimestampInSeconds(),
      discarded_events: A
    }];
    return ZIQ.createEnvelope(B ? {
      dsn: B
    } : {}, [Z]);
  }
  Iu0.createClientReportEnvelope = YIQ;
}