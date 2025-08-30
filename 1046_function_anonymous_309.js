Ms0 => {
  Object.defineProperty(Ms0, "__esModule", {
    value: true
  });
  var qs0 = j9();
  var Ns0 = "SessionTiming";
  var OyQ = () => {
    let A = Date.now();
    return {
      name: Ns0,
      setupOnce() {},
      processEvent(B) {
        let Q = Date.now();
        return {
          ...B,
          extra: {
            ...B.extra,
            ["session:start"]: A,
            ["session:duration"]: Q - A,
            ["session:end"]: Q
          }
        };
      }
    };
  };
  var Ls0 = qs0.defineIntegration(OyQ);
  var RyQ = qs0.convertIntegrationFnToClass(Ns0, Ls0);
  Ms0.SessionTiming = RyQ;
  Ms0.sessionTimingIntegration = Ls0;
}