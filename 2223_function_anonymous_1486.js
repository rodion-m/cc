(vl8, gb2) => {
  var {
    defineProperty: LP1,
    getOwnPropertyDescriptor: h76,
    getOwnPropertyNames: g76
  } = Object;
  var u76 = Object.prototype.hasOwnProperty;
  var TU = (A, B) => LP1(A, "name", {
    value: B,
    configurable: true
  });
  var m76 = (A, B) => {
    for (var Q in B) {
      LP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var d76 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of g76(B)) {
        if (!u76.call(A, G) && G !== Q) {
          LP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = h76(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var c76 = A => d76(LP1({}, "__esModule", {
    value: true
  }), A);
  var hb2 = {};
  m76(hb2, {
    constructStack: () => AX0
  });
  gb2.exports = c76(hb2);
  var yu = TU((A, B) => {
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
  var e_ = TU((A, B) => {
    return `${A || "anonymous"}${B && B.length > 0 ? ` (a.k.a. ${B.join(",")})` : ""}`;
  }, "getMiddlewareNameWithAliases");
  var AX0 = TU(() => {
    let A = [];
    let B = [];
    let Q = false;
    let Z = new Set();
    let G = TU(V => V.sort((K, H) => bb2[H.step] - bb2[K.step] || fb2[H.priority || "normal"] - fb2[K.priority || "normal"]), "sort");
    let Y = TU(V => {
      let K = false;
      let H = TU(z => {
        let D = yu(z.name, z.aliases);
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
    let I = TU(V => {
      let K = false;
      let H = TU(z => {
        if (z.middleware === V) {
          K = true;
          for (let D of yu(z.name, z.aliases)) {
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
    let W = TU(V => {
      var K;
      A.forEach(H => {
        V.add(H.middleware, {
          ...H
        });
      });
      B.forEach(H => {
        V.addRelativeTo(H.middleware, {
          ...H
        });
      });
      if ((K = V.identifyOnResolve) != null) {
        K.call(V, F.identifyOnResolve());
      }
      return V;
    }, "cloneTo");
    let J = TU(V => {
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
    let X = TU((V = false) => {
      let K = [];
      let H = [];
      let z = {};
      A.forEach(C => {
        let w = {
          ...C,
          before: [],
          after: []
        };
        for (let L of yu(w.name, w.aliases)) {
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
        for (let L of yu(w.name, w.aliases)) {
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
            throw new Error(`${C.toMiddleware} is not found when adding ${e_(C.name, C.aliases)} middleware ${C.relation} ${C.toMiddleware}`);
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
        let w = yu(H, D);
        if (w.length > 0) {
          if (w.some(L => Z.has(L))) {
            if (!z) {
              throw new Error(`Duplicate middleware name '${e_(H, D)}'`);
            }
            for (let L of w) {
              let N = A.findIndex(M => {
                var P;
                return M.name === L || ((P = M.aliases) == null ? undefined : P.some(_ => _ === L));
              });
              if (N === -1) {
                continue;
              }
              let T = A[N];
              if (T.step !== C.step || C.priority !== T.priority) {
                throw new Error(`"${e_(T.name, T.aliases)}" middleware with ${T.priority} priority in ${T.step} step cannot be overridden by "${e_(H, D)}" middleware with ${C.priority} priority in ${C.step} step.`);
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
        let w = yu(H, D);
        if (w.length > 0) {
          if (w.some(L => Z.has(L))) {
            if (!z) {
              throw new Error(`Duplicate middleware name '${e_(H, D)}'`);
            }
            for (let L of w) {
              let N = B.findIndex(M => {
                var P;
                return M.name === L || ((P = M.aliases) == null ? undefined : P.some(_ => _ === L));
              });
              if (N === -1) {
                continue;
              }
              let T = B[N];
              if (T.toMiddleware !== C.toMiddleware || T.relation !== C.relation) {
                throw new Error(`"${e_(T.name, T.aliases)}" middleware ${T.relation} "${T.toMiddleware}" middleware cannot be overridden by "${e_(H, D)}" middleware ${C.relation} "${C.toMiddleware}" middleware.`);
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
      clone: () => W(AX0()),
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
        let H = TU(z => {
          let {
            tags: D,
            name: C,
            aliases: w
          } = z;
          if (D && D.includes(V)) {
            let L = yu(C, w);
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
        var K;
        let H = W(AX0());
        H.use(V);
        H.identifyOnResolve(Q || H.identifyOnResolve() || (((K = V.identifyOnResolve) == null ? undefined : K.call(V)) ?? false));
        return H;
      },
      applyToStack: W,
      identify: () => {
        return X(true).map(V => {
          let K = V.step ?? V.relation + " " + V.toMiddleware;
          return e_(V.name, V.aliases) + " - " + K;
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
  var bb2 = {
    initialize: 5,
    serialize: 4,
    build: 3,
    finalizeRequest: 2,
    deserialize: 1
  };
  var fb2 = {
    high: 3,
    normal: 2,
    low: 1
  };
}