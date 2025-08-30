ud0 => {
  Object.defineProperty(ud0, "__esModule", {
    value: true
  });
  var jl1 = EA();
  var nCQ = YV1();
  function yl1(A, B) {
    let Q;
    jl1.forEachEnvelopeItem(A, (Z, G) => {
      if (B.includes(G)) {
        Q = Array.isArray(Z) ? Z[1] : undefined;
      }
      return !!Q;
    });
    return Q;
  }
  function aCQ(A, B) {
    return Q => {
      let Z = A(Q);
      return {
        ...Z,
        send: async G => {
          let Y = yl1(G, ["event", "transaction", "profile", "replay_event"]);
          if (Y) {
            Y.release = B;
          }
          return Z.send(G);
        }
      };
    };
  }
  function sCQ(A, B) {
    return jl1.createEnvelope(B ? {
      ...A[0],
      dsn: B
    } : A[0], A[1]);
  }
  function rCQ(A, B) {
    return Q => {
      let Z = A(Q);
      let G = new Map();
      function Y(J, X) {
        let F = X ? `${J}:${X}` : J;
        let V = G.get(F);
        if (!V) {
          let K = jl1.dsnFromString(J);
          if (!K) {
            return;
          }
          let H = nCQ.getEnvelopeEndpointWithUrlEncodedAuth(K, Q.tunnel);
          V = X ? aCQ(A, X)({
            ...Q,
            url: H
          }) : A({
            ...Q,
            url: H
          });
          G.set(F, V);
        }
        return [J, V];
      }
      async function I(J) {
        function X(K) {
          let H = K && K.length ? K : ["event"];
          return yl1(J, H);
        }
        let F = B({
          envelope: J,
          getEvent: X
        }).map(K => {
          if (typeof K === "string") {
            return Y(K, undefined);
          } else {
            return Y(K.dsn, K.release);
          }
        }).filter(K => !!K);
        if (F.length === 0) {
          F.push(["", Z]);
        }
        return (await Promise.all(F.map(([K, H]) => H.send(sCQ(J, K)))))[0];
      }
      async function W(J) {
        let X = [await Z.flush(J)];
        for (let [, F] of G) {
          X.push(await F.flush(J));
        }
        return X.every(F => F);
      }
      return {
        send: I,
        flush: W
      };
    };
  }
  ud0.eventFromEnvelope = yl1;
  ud0.makeMultiplexedTransport = rCQ;
}