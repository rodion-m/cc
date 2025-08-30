Wn0 => {
  var {
    _optionalChain: Kp1
  } = EA();
  Object.defineProperty(Wn0, "__esModule", {
    value: true
  });
  var oRQ = X1("fs");
  var Zn0 = j9();
  var Gn0 = EA();
  var dV1 = new Gn0.LRUMap(100);
  var tRQ = 7;
  var Yn0 = "ContextLines";
  function eRQ(A) {
    return new Promise((B, Q) => {
      oRQ.readFile(A, "utf8", (Z, G) => {
        if (Z) {
          Q(Z);
        } else {
          B(G);
        }
      });
    });
  }
  var ATQ = (A = {}) => {
    let B = A.frameContextLines !== undefined ? A.frameContextLines : tRQ;
    return {
      name: Yn0,
      setupOnce() {},
      processEvent(Q) {
        return QTQ(Q, B);
      }
    };
  };
  var In0 = Zn0.defineIntegration(ATQ);
  var BTQ = Zn0.convertIntegrationFnToClass(Yn0, In0);
  async function QTQ(A, B) {
    let Q = {};
    let Z = [];
    if (B > 0 && Kp1([A, "access", G => G.exception, "optionalAccess", G => G.values])) {
      for (let G of A.exception.values) {
        if (!Kp1([G, "access", Y => Y.stacktrace, "optionalAccess", Y => Y.frames])) {
          continue;
        }
        for (let Y = G.stacktrace.frames.length - 1; Y >= 0; Y--) {
          let I = G.stacktrace.frames[Y];
          if (I.filename && !Q[I.filename] && !dV1.get(I.filename)) {
            Z.push(GTQ(I.filename));
            Q[I.filename] = 1;
          }
        }
      }
    }
    if (Z.length > 0) {
      await Promise.all(Z);
    }
    if (B > 0 && Kp1([A, "access", G => G.exception, "optionalAccess", G => G.values])) {
      for (let G of A.exception.values) {
        if (G.stacktrace && G.stacktrace.frames) {
          await ZTQ(G.stacktrace.frames, B);
        }
      }
    }
    return A;
  }
  function ZTQ(A, B) {
    for (let Q of A) {
      if (Q.filename && Q.context_line === undefined) {
        let Z = dV1.get(Q.filename);
        if (Z) {
          try {
            Gn0.addContextToFrame(Z, Q, B);
          } catch (G) {}
        }
      }
    }
  }
  async function GTQ(A) {
    let B = dV1.get(A);
    if (B === null) {
      return null;
    }
    if (B !== undefined) {
      return B;
    }
    let Q = null;
    try {
      Q = (await eRQ(A)).split(`
`);
    } catch (Z) {}
    dV1.set(A, Q);
    return Q;
  }
  Wn0.ContextLines = BTQ;
  Wn0.contextLinesIntegration = In0;
}