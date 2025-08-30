Bg0 => {
  Object.defineProperty(Bg0, "__esModule", {
    value: true
  });
  var Ag0 = oD();
  mq();
  Y$();
  var JZQ = bX();
  var XZQ = Dc1();
  var LF1 = ZR();
  var v21 = JZQ.GLOBAL_OBJ;
  var NF1;
  function FZQ(A) {
    LF1.addHandler("history", A);
    LF1.maybeInstrument("history", VZQ);
  }
  function VZQ() {
    if (!XZQ.supportsHistory()) {
      return;
    }
    let A = v21.onpopstate;
    v21.onpopstate = function (...Q) {
      let Z = v21.location.href;
      let G = NF1;
      NF1 = Z;
      let Y = {
        from: G,
        to: Z
      };
      LF1.triggerHandlers("history", Y);
      if (A) {
        try {
          return A.apply(this, Q);
        } catch (I) {}
      }
    };
    function B(Q) {
      return function (...Z) {
        let G = Z.length > 2 ? Z[2] : undefined;
        if (G) {
          let Y = NF1;
          let I = String(G);
          NF1 = I;
          let W = {
            from: Y,
            to: I
          };
          LF1.triggerHandlers("history", W);
        }
        return Q.apply(this, Z);
      };
    }
    Ag0.fill(v21.history, "pushState", B);
    Ag0.fill(v21.history, "replaceState", B);
  }
  Bg0.addHistoryInstrumentationHandler = FZQ;
}