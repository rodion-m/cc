(cV8, D$A) => {
  var {
    defineProperty: OC1,
    getOwnPropertyDescriptor: RU9,
    getOwnPropertyNames: TU9
  } = Object;
  var PU9 = Object.prototype.hasOwnProperty;
  var CC = (A, B) => OC1(A, "name", {
    value: B,
    configurable: true
  });
  var SU9 = (A, B) => {
    for (var Q in B) {
      OC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var jU9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of TU9(B)) {
        if (!PU9.call(A, G) && G !== Q) {
          OC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = RU9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var yU9 = A => jU9(OC1({}, "__esModule", {
    value: true
  }), A);
  var z$A = {};
  SU9(z$A, {
    constructStack: () => et1
  });
  D$A.exports = yU9(z$A);
  var jh = CC((A, B) => {
    let Q = [];
    if (A) {
      Q.push(A);
    }
    if (B) {
      for (let Z of B) {
        Q.push(Z);
      }
    }
    return Q;
  }, "getAllAliases");
  var ay = CC((A, B) => {
    return `${A || "anonymous"}${B && B.length > 0 ? ` (a.k.a. ${B.join(",")})` : ""}`;
  }, "getMiddlewareNameWithAliases");
  var et1 = CC(() => {
    let A = [];
    let B = [];
    let Q = false;
    let Z = new Set();
    let G = CC(V => V.sort((K, H) => K$A[H.step] - K$A[K.step] || H$A[H.priority || "normal"] - H$A[K.priority || "normal"]), "sort");
    let Y = CC(V => {
      let K = false;
      let H = CC(z => {
        let D = jh(z.name, z.aliases);
        if (D.includes(V)) {
          K = true;
          for (let C of D) {
            Z.delete(C);
          }
          return false;
        }
        return true;
      }, "filterCb");
      A = A.filter(H);
      B = B.filter(H);
      return K;
    }, "removeByName");
    let I = CC(V => {
      let K = false;
      let H = CC(z => {
        if (z.middleware === V) {
          K = true;
          for (let D of jh(z.name, z.aliases)) {
            Z.delete(D);
          }
          return false;
        }
        return true;
      }, "filterCb");
      A = A.filter(H);
      B = B.filter(H);
      return K;
    }, "removeByReference");
    let W = CC(V => {
      A.forEach(K => {
        V.add(K.middleware, {
          ...K
        });
      });
      B.forEach(K => {
        V.addRelativeTo(K.middleware, {
          ...K
        });
      });
      V.identifyOnResolve?.(F.identifyOnResolve());
      return V;
    }, "cloneTo");
    let J = CC(V => {
      let K = [];
      V.before.forEach(H => {
        if (H.before.length === 0 && H.after.length === 0) {
          K.push(H);
        } else {
          K.push(...J(H));
        }
      });
      K.push(V);
      V.after.reverse().forEach(H => {
        if (H.before.length === 0 && H.after.length === 0) {
          K.push(H);
        } else {
          K.push(...J(H));
        }
      });
      return K;
    }, "expandRelativeMiddlewareList");
    let X = CC((V = false) => {
      let K = [];
      let H = [];
      let z = {};
      A.forEach(C => {
        let w = {
          ...C,
          before: [],
          after: []
        };
        for (let L of jh(w.name, w.aliases)) {
          z[L] = w;
        }
        K.push(w);
      });
      B.forEach(C => {
        let w = {
          ...C,
          before: [],
          after: []
        };
        for (let L of jh(w.name, w.aliases)) {
          z[L] = w;
        }
        H.push(w);
      });
      H.forEach(C => {
        if (C.toMiddleware) {
          let w = z[C.toMiddleware];
          if (w === undefined) {
            if (V) {
              return;
            }
            throw new Error(`${C.toMiddleware} is not found when adding ${ay(C.name, C.aliases)} middleware ${C.relation} ${C.toMiddleware}`);
          }
          if (C.relation === "after") {
            w.after.push(C);
          }
          if (C.relation === "before") {
            w.before.push(C);
          }
        }
      });
      return G(K).map(J).reduce((C, w) => {
        C.push(...w);
        return C;
      }, []);
    }, "getMiddlewareList");
    let F = {
      add: (V, K = {}) => {
        let {
          name: H,
          override: z,
          aliases: D
        } = K;
        let C = {
          step: "initialize",
          priority: "normal",
          middleware: V,
          ...K
        };
        let w = jh(H, D);
        if (w.length > 0) {
          if (w.some(L => Z.has(L))) {
            if (!z) {
              throw new Error(`Duplicate middleware name '${ay(H, D)}'`);
            }
            for (let L of w) {
              let N = A.findIndex(M => M.name === L || M.aliases?.some(P => P === L));
              if (N === -1) {
                continue;
              }
              let T = A[N];
              if (T.step !== C.step || C.priority !== T.priority) {
                throw new Error(`"${ay(T.name, T.aliases)}" middleware with ${T.priority} priority in ${T.step} step cannot be overridden by "${ay(H, D)}" middleware with ${C.priority} priority in ${C.step} step.`);
              }
              A.splice(N, 1);
            }
          }
          for (let L of w) {
            Z.add(L);
          }
        }
        A.push(C);
      },
      addRelativeTo: (V, K) => {
        let {
          name: H,
          override: z,
          aliases: D
        } = K;
        let C = {
          middleware: V,
          ...K
        };
        let w = jh(H, D);
        if (w.length > 0) {
          if (w.some(L => Z.has(L))) {
            if (!z) {
              throw new Error(`Duplicate middleware name '${ay(H, D)}'`);
            }
            for (let L of w) {
              let N = B.findIndex(M => M.name === L || M.aliases?.some(P => P === L));
              if (N === -1) {
                continue;
              }
              let T = B[N];
              if (T.toMiddleware !== C.toMiddleware || T.relation !== C.relation) {
                throw new Error(`"${ay(T.name, T.aliases)}" middleware ${T.relation} "${T.toMiddleware}" middleware cannot be overridden by "${ay(H, D)}" middleware ${C.relation} "${C.toMiddleware}" middleware.`);
              }
              B.splice(N, 1);
            }
          }
          for (let L of w) {
            Z.add(L);
          }
        }
        B.push(C);
      },
      clone: () => W(et1()),
      use: V => {
        V.applyToStack(F);
      },
      remove: V => {
        if (typeof V === "string") {
          return Y(V);
        } else {
          return I(V);
        }
      },
      removeByTag: V => {
        let K = false;
        let H = CC(z => {
          let {
            tags: D,
            name: C,
            aliases: w
          } = z;
          if (D && D.includes(V)) {
            let L = jh(C, w);
            for (let N of L) {
              Z.delete(N);
            }
            K = true;
            return false;
          }
          return true;
        }, "filterCb");
        A = A.filter(H);
        B = B.filter(H);
        return K;
      },
      concat: V => {
        let K = W(et1());
        K.use(V);
        K.identifyOnResolve(Q || K.identifyOnResolve() || (V.identifyOnResolve?.() ?? false));
        return K;
      },
      applyToStack: W,
      identify: () => {
        return X(true).map(V => {
          let K = V.step ?? V.relation + " " + V.toMiddleware;
          return ay(V.name, V.aliases) + " - " + K;
        });
      },
      identifyOnResolve(V) {
        if (typeof V === "boolean") {
          Q = V;
        }
        return Q;
      },
      resolve: (V, K) => {
        for (let H of X().map(z => z.middleware).reverse()) {
          V = H(V, K);
        }
        if (Q) {
          console.log(F.identify());
        }
        return V;
      }
    };
    return F;
  }, "constructStack");
  var K$A = {
    initialize: 5,
    serialize: 4,
    build: 3,
    finalizeRequest: 2,
    deserialize: 1
  };
  var H$A = {
    high: 3,
    normal: 2,
    low: 1
  };
}