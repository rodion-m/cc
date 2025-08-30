Hs0 => {
  Object.defineProperty(Hs0, "__esModule", {
    value: true
  });
  var MB1 = j9();
  var Fs0 = EA();
  var CyQ = Fs0.GLOBAL_OBJ;
  var Vs0 = "ReportingObserver";
  var Xs0 = new WeakMap();
  var UyQ = (A = {}) => {
    let B = A.types || ["crash", "deprecation", "intervention"];
    function Q(Z) {
      if (!Xs0.has(MB1.getClient())) {
        return;
      }
      for (let G of Z) {
        MB1.withScope(Y => {
          Y.setExtra("url", G.url);
          let I = `ReportingObserver [${G.type}]`;
          let W = "No details available";
          if (G.body) {
            let J = {};
            for (let X in G.body) {
              J[X] = G.body[X];
            }
            Y.setExtra("body", J);
            if (G.type === "crash") {
              let X = G.body;
              W = [X.crashId || "", X.reason || ""].join(" ").trim() || W;
            } else {
              W = G.body.message || W;
            }
          }
          MB1.captureMessage(`${I}: ${W}`);
        });
      }
    }
    return {
      name: Vs0,
      setupOnce() {
        if (!Fs0.supportsReportingObserver()) {
          return;
        }
        new CyQ.ReportingObserver(Q, {
          buffered: true,
          types: B
        }).observe();
      },
      setup(Z) {
        Xs0.set(Z, true);
      }
    };
  };
  var Ks0 = MB1.defineIntegration(UyQ);
  var EyQ = MB1.convertIntegrationFnToClass(Vs0, Ks0);
  Hs0.ReportingObserver = EyQ;
  Hs0.reportingObserverIntegration = Ks0;
}