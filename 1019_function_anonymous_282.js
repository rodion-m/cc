kn0 => {
  Object.defineProperty(kn0, "__esModule", {
    value: true
  });
  var Tn0 = X1("fs");
  var Pn0 = X1("path");
  var Sn0 = j9();
  var $p1;
  var jn0 = "Modules";
  function aTQ() {
    try {
      if (X1.cache) {
        return Object.keys(X1.cache);
      } else {
        return [];
      }
    } catch (A) {
      return [];
    }
  }
  function sTQ() {
    let A = X1.main && X1.main.paths || [];
    let B = aTQ();
    let Q = {};
    let Z = {};
    B.forEach(G => {
      let Y = G;
      let I = () => {
        let W = Y;
        Y = Pn0.dirname(W);
        if (!Y || W === Y || Z[W]) {
          return;
        }
        if (A.indexOf(Y) < 0) {
          return I();
        }
        let J = Pn0.join(W, "package.json");
        Z[W] = true;
        if (!Tn0.existsSync(J)) {
          return I();
        }
        try {
          let X = JSON.parse(Tn0.readFileSync(J, "utf8"));
          Q[X.name] = X.version;
        } catch (X) {}
      };
      I();
    });
    return Q;
  }
  function rTQ() {
    if (!$p1) {
      $p1 = sTQ();
    }
    return $p1;
  }
  var oTQ = () => {
    return {
      name: jn0,
      setupOnce() {},
      processEvent(A) {
        A.modules = {
          ...A.modules,
          ...rTQ()
        };
        return A;
      }
    };
  };
  var yn0 = Sn0.defineIntegration(oTQ);
  var tTQ = Sn0.convertIntegrationFnToClass(jn0, yn0);
  kn0.Modules = tTQ;
  kn0.modulesIntegration = yn0;
}