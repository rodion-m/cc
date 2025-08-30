Zg0 => {
  Object.defineProperty(Zg0, "__esModule", {
    value: true
  });
  var OF1 = rD();
  var MF1 = oD();
  var HZQ = bX();
  var RF1 = ZR();
  var zZQ = HZQ.GLOBAL_OBJ;
  var b21 = "__sentry_xhr_v3__";
  function DZQ(A) {
    RF1.addHandler("xhr", A);
    RF1.maybeInstrument("xhr", Qg0);
  }
  function Qg0() {
    if (!zZQ.XMLHttpRequest) {
      return;
    }
    let A = XMLHttpRequest.prototype;
    MF1.fill(A, "open", function (B) {
      return function (...Q) {
        let Z = Date.now();
        let G = OF1.isString(Q[0]) ? Q[0].toUpperCase() : undefined;
        let Y = CZQ(Q[1]);
        if (!G || !Y) {
          return B.apply(this, Q);
        }
        this[b21] = {
          method: G,
          url: Y,
          request_headers: {}
        };
        if (G === "POST" && Y.match(/sentry_key/)) {
          this.__sentry_own_request__ = true;
        }
        let I = () => {
          let W = this[b21];
          if (!W) {
            return;
          }
          if (this.readyState === 4) {
            try {
              W.status_code = this.status;
            } catch (X) {}
            let J = {
              args: [G, Y],
              endTimestamp: Date.now(),
              startTimestamp: Z,
              xhr: this
            };
            RF1.triggerHandlers("xhr", J);
          }
        };
        if ("onreadystatechange" in this && typeof this.onreadystatechange === "function") {
          MF1.fill(this, "onreadystatechange", function (W) {
            return function (...J) {
              I();
              return W.apply(this, J);
            };
          });
        } else {
          this.addEventListener("readystatechange", I);
        }
        MF1.fill(this, "setRequestHeader", function (W) {
          return function (...J) {
            let [X, F] = J;
            let V = this[b21];
            if (V && OF1.isString(X) && OF1.isString(F)) {
              V.request_headers[X.toLowerCase()] = F;
            }
            return W.apply(this, J);
          };
        });
        return B.apply(this, Q);
      };
    });
    MF1.fill(A, "send", function (B) {
      return function (...Q) {
        let Z = this[b21];
        if (!Z) {
          return B.apply(this, Q);
        }
        if (Q[0] !== undefined) {
          Z.body = Q[0];
        }
        let G = {
          args: [Z.method, Z.url],
          startTimestamp: Date.now(),
          xhr: this
        };
        RF1.triggerHandlers("xhr", G);
        return B.apply(this, Q);
      };
    });
  }
  function CZQ(A) {
    if (OF1.isString(A)) {
      return A;
    }
    try {
      return A.toString();
    } catch (B) {}
    return;
  }
  Zg0.SENTRY_XHR_DATA_KEY = b21;
  Zg0.addXhrInstrumentationHandler = DZQ;
  Zg0.instrumentXHR = Qg0;
}