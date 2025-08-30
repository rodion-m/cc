fi0 => {
  var {
    _optionalChain: KRQ
  } = EA();
  Object.defineProperty(fi0, "__esModule", {
    value: true
  });
  var vi0 = X1("domain");
  var Pf = j9();
  function bi0() {
    return vi0.active;
  }
  function HRQ() {
    let A = bi0();
    if (!A) {
      return;
    }
    Pf.ensureHubOnCarrier(A);
    return Pf.getHubFromCarrier(A);
  }
  function zRQ(A) {
    let B = {};
    Pf.ensureHubOnCarrier(B, A);
    return Pf.getHubFromCarrier(B);
  }
  function DRQ(A, B) {
    let Q = bi0();
    if (Q && KRQ([B, "optionalAccess", I => I.reuseExisting])) {
      return A();
    }
    let Z = vi0.create();
    let G = Q ? Pf.getHubFromCarrier(Q) : undefined;
    let Y = zRQ(G);
    Pf.setHubOnCarrier(Z, Y);
    return Z.bind(() => {
      return A();
    })();
  }
  function CRQ() {
    Pf.setAsyncContextStrategy({
      getCurrentHub: HRQ,
      runWithAsyncContext: DRQ
    });
  }
  fi0.setDomainAsyncContextStrategy = CRQ;
}