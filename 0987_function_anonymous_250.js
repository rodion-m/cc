Kp0 => {
  Object.defineProperty(Kp0, "__esModule", {
    value: true
  });
  var kNQ = pl();
  var _NQ = il();
  var xNQ = Lf();
  var vNQ = nl();
  var Fp0 = Wp0();
  var Vp0 = () => {
    return Fp0.getInteractionCount();
  };
  var Jp0 = 10;
  var FR = [];
  var sl1 = {};
  var Xp0 = A => {
    let B = FR[FR.length - 1];
    let Q = sl1[A.interactionId];
    if (Q || FR.length < Jp0 || A.duration > B.latency) {
      if (Q) {
        Q.entries.push(A);
        Q.latency = Math.max(Q.latency, A.duration);
      } else {
        let Z = {
          id: A.interactionId,
          latency: A.duration,
          entries: [A]
        };
        sl1[Z.id] = Z;
        FR.push(Z);
      }
      FR.sort((Z, G) => G.latency - Z.latency);
      FR.splice(Jp0).forEach(Z => {
        delete sl1[Z.id];
      });
    }
  };
  var bNQ = () => {
    let A = Math.min(FR.length - 1, Math.floor(Vp0() / 50));
    return FR[A];
  };
  var fNQ = (A, B) => {
    B = B || {};
    Fp0.initInteractionCountPolyfill();
    let Q = _NQ.initMetric("INP");
    let Z;
    let G = I => {
      I.forEach(J => {
        if (J.interactionId) {
          Xp0(J);
        }
        if (J.entryType === "first-input") {
          if (!FR.some(F => {
            return F.entries.some(V => {
              return J.duration === V.duration && J.startTime === V.startTime;
            });
          })) {
            Xp0(J);
          }
        }
      });
      let W = bNQ();
      if (W && W.latency !== Q.value) {
        Q.value = W.latency;
        Q.entries = W.entries;
        Z();
      }
    };
    let Y = xNQ.observe("event", G, {
      durationThreshold: B.durationThreshold || 40
    });
    Z = kNQ.bindReporter(A, Q, B.reportAllChanges);
    if (Y) {
      Y.observe({
        type: "first-input",
        buffered: true
      });
      vNQ.onHidden(() => {
        G(Y.takeRecords());
        if (Q.value < 0 && Vp0() > 0) {
          Q.value = 0;
          Q.entries = [];
        }
        Z(true);
      });
    }
  };
  Kp0.onINP = fNQ;
}