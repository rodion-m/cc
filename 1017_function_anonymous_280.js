Ln0 => {
  var {
    _optionalChain: UG
  } = EA();
  Object.defineProperty(Ln0, "__esModule", {
    value: true
  });
  var Up1 = j9();
  var pV1 = EA();
  var fTQ = Tf();
  var iV1 = $n0();
  function Ep1(A) {
    let B = [];
    let Q = false;
    function Z(I) {
      B = [];
      if (Q) {
        return;
      }
      Q = true;
      A(I);
    }
    B.push(Z);
    function G(I) {
      B.push(I);
    }
    function Y(I) {
      let W = B.pop() || Z;
      try {
        W(I);
      } catch (J) {
        Z(I);
      }
    }
    return {
      add: G,
      next: Y
    };
  }
  class wn0 {
    constructor() {
      let {
        Session: A
      } = X1("inspector");
      this._session = new A();
    }
    configureAndConnect(A, B) {
      this._session.connect();
      this._session.on("Debugger.paused", Q => {
        A(Q, () => {
          this._session.post("Debugger.resume");
        });
      });
      this._session.post("Debugger.enable");
      this._session.post("Debugger.setPauseOnExceptions", {
        state: B ? "all" : "uncaught"
      });
    }
    setPauseOnExceptions(A) {
      this._session.post("Debugger.setPauseOnExceptions", {
        state: A ? "all" : "uncaught"
      });
    }
    getLocalVariables(A, B) {
      this._getProperties(A, Q => {
        let {
          add: Z,
          next: G
        } = Ep1(B);
        for (let Y of Q) {
          if (UG([Y, "optionalAccess", I => I.value, "optionalAccess", I => I.objectId]) && UG([Y, "optionalAccess", I => I.value, "access", I => I.className]) === "Array") {
            let I = Y.value.objectId;
            Z(W => this._unrollArray(I, Y.name, W, G));
          } else if (UG([Y, "optionalAccess", I => I.value, "optionalAccess", I => I.objectId]) && UG([Y, "optionalAccess", I => I.value, "optionalAccess", I => I.className]) === "Object") {
            let I = Y.value.objectId;
            Z(W => this._unrollObject(I, Y.name, W, G));
          } else if (UG([Y, "optionalAccess", I => I.value, "optionalAccess", I => I.value]) != null || UG([Y, "optionalAccess", I => I.value, "optionalAccess", I => I.description]) != null) {
            Z(I => this._unrollOther(Y, I, G));
          }
        }
        G({});
      });
    }
    _getProperties(A, B) {
      this._session.post("Runtime.getProperties", {
        objectId: A,
        ownProperties: true
      }, (Q, Z) => {
        if (Q) {
          B([]);
        } else {
          B(Z.result);
        }
      });
    }
    _unrollArray(A, B, Q, Z) {
      this._getProperties(A, G => {
        Q[B] = G.filter(Y => Y.name !== "length" && !isNaN(parseInt(Y.name, 10))).sort((Y, I) => parseInt(Y.name, 10) - parseInt(I.name, 10)).map(Y => UG([Y, "optionalAccess", I => I.value, "optionalAccess", I => I.value]));
        Z(Q);
      });
    }
    _unrollObject(A, B, Q, Z) {
      this._getProperties(A, G => {
        Q[B] = G.map(Y => [Y.name, UG([Y, "optionalAccess", I => I.value, "optionalAccess", I => I.value])]).reduce((Y, [I, W]) => {
          Y[I] = W;
          return Y;
        }, {});
        Z(Q);
      });
    }
    _unrollOther(A, B, Q) {
      if (UG([A, "optionalAccess", Z => Z.value, "optionalAccess", Z => Z.value]) != null) {
        B[A.name] = A.value.value;
      } else if (UG([A, "optionalAccess", Z => Z.value, "optionalAccess", Z => Z.description]) != null && UG([A, "optionalAccess", Z => Z.value, "optionalAccess", Z => Z.type]) !== "function") {
        B[A.name] = `<${A.value.description}>`;
      }
      Q(B);
    }
  }
  function hTQ() {
    try {
      return new wn0();
    } catch (A) {
      return;
    }
  }
  var qn0 = "LocalVariables";
  var gTQ = (A = {}, B = hTQ()) => {
    let Q = new pV1.LRUMap(20);
    let Z;
    let G = false;
    function Y(J, {
      params: {
        reason: X,
        data: F,
        callFrames: V
      }
    }, K) {
      if (X !== "exception" && X !== "promiseRejection") {
        K();
        return;
      }
      UG([Z, "optionalCall", C => C()]);
      let H = iV1.hashFromStack(J, UG([F, "optionalAccess", C => C.description]));
      if (H == null) {
        K();
        return;
      }
      let {
        add: z,
        next: D
      } = Ep1(C => {
        Q.set(H, C);
        K();
      });
      for (let C = 0; C < Math.min(V.length, 5); C++) {
        let {
          scopeChain: w,
          functionName: L,
          this: N
        } = V[C];
        let T = w.find(P => P.type === "local");
        let M = N.className === "global" || !N.className ? L : `${N.className}.${L}`;
        if (UG([T, "optionalAccess", P => P.object, "access", P => P.objectId]) === undefined) {
          z(P => {
            P[C] = {
              function: M
            };
            D(P);
          });
        } else {
          let P = T.object.objectId;
          z(_ => UG([B, "optionalAccess", b => b.getLocalVariables, "call", b => b(P, j => {
            _[C] = {
              function: M,
              vars: j
            };
            D(_);
          })]));
        }
      }
      D([]);
    }
    function I(J) {
      let X = iV1.hashFrames(UG([J, "optionalAccess", K => K.stacktrace, "optionalAccess", K => K.frames]));
      if (X === undefined) {
        return;
      }
      let F = Q.remove(X);
      if (F === undefined) {
        return;
      }
      let V = (UG([J, "access", K => K.stacktrace, "optionalAccess", K => K.frames]) || []).filter(K => K.function !== "new Promise");
      for (let K = 0; K < V.length; K++) {
        let H = V.length - K - 1;
        if (!V[H] || !F[K]) {
          break;
        }
        if (F[K].vars === undefined || V[H].in_app === false || !iV1.functionNamesMatch(V[H].function, F[K].function)) {
          continue;
        }
        V[H].vars = F[K].vars;
      }
    }
    function W(J) {
      for (let X of UG([J, "optionalAccess", F => F.exception, "optionalAccess", F => F.values]) || []) {
        I(X);
      }
      return J;
    }
    return {
      name: qn0,
      setupOnce() {
        let J = Up1.getClient();
        let X = UG([J, "optionalAccess", F => F.getOptions, "call", F => F()]);
        if (B && UG([X, "optionalAccess", F => F.includeLocalVariables])) {
          if (fTQ.NODE_VERSION.major < 18) {
            pV1.logger.log("The `LocalVariables` integration is only supported on Node >= v18.");
            return;
          }
          let V = A.captureAllExceptions !== false;
          B.configureAndConnect((K, H) => Y(X.stackParser, K, H), V);
          if (V) {
            let K = A.maxExceptionsPerSecond || 50;
            Z = iV1.createRateLimiter(K, () => {
              pV1.logger.log("Local variables rate-limit lifted.");
              UG([B, "optionalAccess", H => H.setPauseOnExceptions, "call", H => H(true)]);
            }, H => {
              pV1.logger.log(`Local variables rate-limit exceeded. Disabling capturing of caught exceptions for ${H} seconds.`);
              UG([B, "optionalAccess", z => z.setPauseOnExceptions, "call", z => z(false)]);
            });
          }
          G = true;
        }
      },
      processEvent(J) {
        if (G) {
          return W(J);
        }
        return J;
      },
      _getCachedFramesCount() {
        return Q.size;
      },
      _getFirstCachedFrame() {
        return Q.values()[0];
      }
    };
  };
  var Nn0 = Up1.defineIntegration(gTQ);
  var uTQ = Up1.convertIntegrationFnToClass(qn0, Nn0);
  Ln0.LocalVariablesSync = uTQ;
  Ln0.createCallbackList = Ep1;
  Ln0.localVariablesSyncIntegration = Nn0;
}