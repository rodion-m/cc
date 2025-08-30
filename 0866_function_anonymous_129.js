ph0 => {
  Object.defineProperty(ph0, "__esModule", {
    value: true
  });
  var q3Q = _21();
  var UF1 = oD();
  var N3Q = bX();
  var Ac1 = ZR();
  var Pl = N3Q.GLOBAL_OBJ;
  var L3Q = 1000;
  var dh0;
  var Bc1;
  var Qc1;
  function M3Q(A) {
    Ac1.addHandler("dom", A);
    Ac1.maybeInstrument("dom", lh0);
  }
  function lh0() {
    if (!Pl.document) {
      return;
    }
    let A = Ac1.triggerHandlers.bind(null, "dom");
    let B = ch0(A, true);
    Pl.document.addEventListener("click", B, false);
    Pl.document.addEventListener("keypress", B, false);
    ["EventTarget", "Node"].forEach(Q => {
      let Z = Pl[Q] && Pl[Q].prototype;
      if (!Z || !Z.hasOwnProperty || !Z.hasOwnProperty("addEventListener")) {
        return;
      }
      UF1.fill(Z, "addEventListener", function (G) {
        return function (Y, I, W) {
          if (Y === "click" || Y == "keypress") {
            try {
              let J = this;
              let X = J.__sentry_instrumentation_handlers__ = J.__sentry_instrumentation_handlers__ || {};
              let F = X[Y] = X[Y] || {
                refCount: 0
              };
              if (!F.handler) {
                let V = ch0(A);
                F.handler = V;
                G.call(this, Y, V, W);
              }
              F.refCount++;
            } catch (J) {}
          }
          return G.call(this, Y, I, W);
        };
      });
      UF1.fill(Z, "removeEventListener", function (G) {
        return function (Y, I, W) {
          if (Y === "click" || Y == "keypress") {
            try {
              let J = this;
              let X = J.__sentry_instrumentation_handlers__ || {};
              let F = X[Y];
              if (F) {
                F.refCount--;
                if (F.refCount <= 0) {
                  G.call(this, Y, F.handler, W);
                  F.handler = undefined;
                  delete X[Y];
                }
                if (Object.keys(X).length === 0) {
                  delete J.__sentry_instrumentation_handlers__;
                }
              }
            } catch (J) {}
          }
          return G.call(this, Y, I, W);
        };
      });
    });
  }
  function O3Q(A) {
    if (A.type !== Bc1) {
      return false;
    }
    try {
      if (!A.target || A.target._sentryId !== Qc1) {
        return false;
      }
    } catch (B) {}
    return true;
  }
  function R3Q(A, B) {
    if (A !== "keypress") {
      return false;
    }
    if (!B || !B.tagName) {
      return true;
    }
    if (B.tagName === "INPUT" || B.tagName === "TEXTAREA" || B.isContentEditable) {
      return false;
    }
    return true;
  }
  function ch0(A, B = false) {
    return Q => {
      if (!Q || Q._sentryCaptured) {
        return;
      }
      let Z = T3Q(Q);
      if (R3Q(Q.type, Z)) {
        return;
      }
      UF1.addNonEnumerableProperty(Q, "_sentryCaptured", true);
      if (Z && !Z._sentryId) {
        UF1.addNonEnumerableProperty(Z, "_sentryId", q3Q.uuid4());
      }
      let G = Q.type === "keypress" ? "input" : Q.type;
      if (!O3Q(Q)) {
        A({
          event: Q,
          name: G,
          global: B
        });
        Bc1 = Q.type;
        Qc1 = Z ? Z._sentryId : undefined;
      }
      clearTimeout(dh0);
      dh0 = Pl.setTimeout(() => {
        Qc1 = undefined;
        Bc1 = undefined;
      }, L3Q);
    };
  }
  function T3Q(A) {
    try {
      return A.target;
    } catch (B) {
      return null;
    }
  }
  ph0.addClickKeypressInstrumentationHandler = M3Q;
  ph0.instrumentDOM = lh0;
}