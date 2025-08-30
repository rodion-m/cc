hd0 => {
  Object.defineProperty(hd0, "__esModule", {
    value: true
  });
  var Pl1 = EA();
  var mCQ = pY();
  var fd0 = 100;
  var Sl1 = 5000;
  var dCQ = 3600000;
  function Tl1(A, B) {
    if (mCQ.DEBUG_BUILD) {
      Pl1.logger.info(`[Offline]: ${A}`, B);
    }
  }
  function cCQ(A) {
    return B => {
      let Q = A(B);
      let Z = B.createStore ? B.createStore(B) : undefined;
      let G = Sl1;
      let Y;
      function I(F, V, K) {
        if (Pl1.envelopeContainsItemType(F, ["replay_event", "replay_recording", "client_report"])) {
          return false;
        }
        if (B.shouldStore) {
          return B.shouldStore(F, V, K);
        }
        return true;
      }
      function W(F) {
        if (!Z) {
          return;
        }
        if (Y) {
          clearTimeout(Y);
        }
        Y = setTimeout(async () => {
          Y = undefined;
          let V = await Z.pop();
          if (V) {
            Tl1("Attempting to send previously queued event");
            X(V).catch(K => {
              Tl1("Failed to retry sending", K);
            });
          }
        }, F);
        if (typeof Y !== "number" && Y.unref) {
          Y.unref();
        }
      }
      function J() {
        if (Y) {
          return;
        }
        W(G);
        G = Math.min(G * 2, dCQ);
      }
      async function X(F) {
        try {
          let V = await Q.send(F);
          let K = fd0;
          if (V) {
            if (V.headers && V.headers["retry-after"]) {
              K = Pl1.parseRetryAfterHeader(V.headers["retry-after"]);
            } else if ((V.statusCode || 0) >= 400) {
              return V;
            }
          }
          W(K);
          G = Sl1;
          return V;
        } catch (V) {
          if (Z && (await I(F, V, G))) {
            await Z.insert(F);
            J();
            Tl1("Error sending. Event queued", V);
            return {};
          } else {
            throw V;
          }
        }
      }
      if (B.flushAtStartup) {
        J();
      }
      return {
        send: X,
        flush: F => Q.flush(F)
      };
    };
  }
  hd0.MIN_DELAY = fd0;
  hd0.START_DELAY = Sl1;
  hd0.makeOfflineTransport = cCQ;
}