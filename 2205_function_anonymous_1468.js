(zl8, VP1) => {
  /*! *****************************************************************************
  Copyright (c) Microsoft Corporation.
  Permission to use, copy, modify, and/or distribute this software for any
  purpose with or without fee is hereby granted.
  THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
  REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
  AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
  INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
  LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
  OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
  PERFORMANCE OF THIS SOFTWARE.
  ***************************************************************************** */
  var ex2;
  var Av2;
  var Bv2;
  var Qv2;
  var Zv2;
  var Gv2;
  var Yv2;
  var Iv2;
  var Wv2;
  var FP1;
  var mJ0;
  var Jv2;
  var Xv2;
  var Wt;
  var Fv2;
  var Vv2;
  var Kv2;
  var Hv2;
  var zv2;
  var Dv2;
  var Cv2;
  var Uv2;
  var Ev2;
  (function (A) {
    var B = typeof global === "object" ? global : typeof self === "object" ? self : typeof this === "object" ? this : {};
    if (typeof define === "function" && define.amd) {
      define("tslib", ["exports"], function (Z) {
        A(Q(B, Q(Z)));
      });
    } else if (typeof VP1 === "object" && typeof zl8 === "object") {
      A(Q(B, Q(zl8)));
    } else {
      A(Q(B));
    }
    function Q(Z, G) {
      if (Z !== B) {
        if (typeof Object.create === "function") {
          Object.defineProperty(Z, "__esModule", {
            value: true
          });
        } else {
          Z.__esModule = true;
        }
      }
      return function (Y, I) {
        return Z[Y] = G ? G(Y, I) : I;
      };
    }
  })(function (A) {
    var B = Object.setPrototypeOf || {
      __proto__: []
    } instanceof Array && function (Q, Z) {
      Q.__proto__ = Z;
    } || function (Q, Z) {
      for (var G in Z) {
        if (Z.hasOwnProperty(G)) {
          Q[G] = Z[G];
        }
      }
    };
    ex2 = function (Q, Z) {
      B(Q, Z);
      function G() {
        this.constructor = Q;
      }
      Q.prototype = Z === null ? Object.create(Z) : (G.prototype = Z.prototype, new G());
    };
    Av2 = Object.assign || function (Q) {
      var Z;
      for (var G = 1, Y = arguments.length; G < Y; G++) {
        Z = arguments[G];
        for (var I in Z) {
          if (Object.prototype.hasOwnProperty.call(Z, I)) {
            Q[I] = Z[I];
          }
        }
      }
      return Q;
    };
    Bv2 = function (Q, Z) {
      var G = {};
      for (var Y in Q) {
        if (Object.prototype.hasOwnProperty.call(Q, Y) && Z.indexOf(Y) < 0) {
          G[Y] = Q[Y];
        }
      }
      if (Q != null && typeof Object.getOwnPropertySymbols === "function") {
        for (var I = 0, Y = Object.getOwnPropertySymbols(Q); I < Y.length; I++) {
          if (Z.indexOf(Y[I]) < 0 && Object.prototype.propertyIsEnumerable.call(Q, Y[I])) {
            G[Y[I]] = Q[Y[I]];
          }
        }
      }
      return G;
    };
    Qv2 = function (Q, Z, G, Y) {
      var I = arguments.length;
      var W = I < 3 ? Z : Y === null ? Y = Object.getOwnPropertyDescriptor(Z, G) : Y;
      var J;
      if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        W = Reflect.decorate(Q, Z, G, Y);
      } else {
        for (var X = Q.length - 1; X >= 0; X--) {
          if (J = Q[X]) {
            W = (I < 3 ? J(W) : I > 3 ? J(Z, G, W) : J(Z, G)) || W;
          }
        }
      }
      if (I > 3 && W) {
        Object.defineProperty(Z, G, W);
      }
      return W;
    };
    Zv2 = function (Q, Z) {
      return function (G, Y) {
        Z(G, Y, Q);
      };
    };
    Gv2 = function (Q, Z) {
      if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(Q, Z);
      }
    };
    Yv2 = function (Q, Z, G, Y) {
      function I(W) {
        if (W instanceof G) {
          return W;
        } else {
          return new G(function (J) {
            J(W);
          });
        }
      }
      return new (G ||= Promise)(function (W, J) {
        function X(K) {
          try {
            V(Y.next(K));
          } catch (H) {
            J(H);
          }
        }
        function F(K) {
          try {
            V(Y.throw(K));
          } catch (H) {
            J(H);
          }
        }
        function V(K) {
          if (K.done) {
            W(K.value);
          } else {
            I(K.value).then(X, F);
          }
        }
        V((Y = Y.apply(Q, Z || [])).next());
      });
    };
    Iv2 = function (Q, Z) {
      var G = {
        label: 0,
        sent: function () {
          if (W[0] & 1) {
            throw W[1];
          }
          return W[1];
        },
        trys: [],
        ops: []
      };
      var Y;
      var I;
      var W;
      var J;
      J = {
        next: X(0),
        throw: X(1),
        return: X(2)
      };
      if (typeof Symbol === "function") {
        J[Symbol.iterator] = function () {
          return this;
        };
      }
      return J;
      function X(V) {
        return function (K) {
          return F([V, K]);
        };
      }
      function F(V) {
        if (Y) {
          throw new TypeError("Generator is already executing.");
        }
        while (G) {
          try {
            Y = 1;
            if (I && (W = V[0] & 2 ? I.return : V[0] ? I.throw || ((W = I.return) && W.call(I), 0) : I.next) && !(W = W.call(I, V[1])).done) {
              return W;
            }
            I = 0;
            if (W) {
              V = [V[0] & 2, W.value];
            }
            switch (V[0]) {
              case 0:
              case 1:
                W = V;
                break;
              case 4:
                G.label++;
                return {
                  value: V[1],
                  done: false
                };
              case 5:
                G.label++;
                I = V[1];
                V = [0];
                continue;
              case 7:
                V = G.ops.pop();
                G.trys.pop();
                continue;
              default:
                if ((W = G.trys, !(W = W.length > 0 && W[W.length - 1])) && (V[0] === 6 || V[0] === 2)) {
                  G = 0;
                  continue;
                }
                if (V[0] === 3 && (!W || V[1] > W[0] && V[1] < W[3])) {
                  G.label = V[1];
                  break;
                }
                if (V[0] === 6 && G.label < W[1]) {
                  G.label = W[1];
                  W = V;
                  break;
                }
                if (W && G.label < W[2]) {
                  G.label = W[2];
                  G.ops.push(V);
                  break;
                }
                if (W[2]) {
                  G.ops.pop();
                }
                G.trys.pop();
                continue;
            }
            V = Z.call(Q, G);
          } catch (K) {
            V = [6, K];
            I = 0;
          } finally {
            Y = W = 0;
          }
        }
        if (V[0] & 5) {
          throw V[1];
        }
        return {
          value: V[0] ? V[1] : undefined,
          done: true
        };
      }
    };
    Ev2 = function (Q, Z, G, Y = G) {
      Q[Y] = Z[G];
    };
    Wv2 = function (Q, Z) {
      for (var G in Q) {
        if (G !== "default" && !Z.hasOwnProperty(G)) {
          Z[G] = Q[G];
        }
      }
    };
    FP1 = function (Q) {
      var Z = typeof Symbol === "function" && Symbol.iterator;
      var G = Z && Q[Z];
      var Y = 0;
      if (G) {
        return G.call(Q);
      }
      if (Q && typeof Q.length === "number") {
        return {
          next: function () {
            if (Q && Y >= Q.length) {
              Q = undefined;
            }
            return {
              value: Q && Q[Y++],
              done: !Q
            };
          }
        };
      }
      throw new TypeError(Z ? "Object is not iterable." : "Symbol.iterator is not defined.");
    };
    mJ0 = function (Q, Z) {
      var G = typeof Symbol === "function" && Q[Symbol.iterator];
      if (!G) {
        return Q;
      }
      var Y = G.call(Q);
      var I;
      var W = [];
      var J;
      try {
        while ((Z === undefined || Z-- > 0) && !(I = Y.next()).done) {
          W.push(I.value);
        }
      } catch (X) {
        J = {
          error: X
        };
      } finally {
        try {
          if (I && !I.done && (G = Y.return)) {
            G.call(Y);
          }
        } finally {
          if (J) {
            throw J.error;
          }
        }
      }
      return W;
    };
    Jv2 = function () {
      var Q = [];
      for (var Z = 0; Z < arguments.length; Z++) {
        Q = Q.concat(mJ0(arguments[Z]));
      }
      return Q;
    };
    Xv2 = function () {
      var Q = 0;
      for (var Z = 0, G = arguments.length; Z < G; Z++) {
        Q += arguments[Z].length;
      }
      var Y = Array(Q);
      var I = 0;
      for (var Z = 0; Z < G; Z++) {
        var W = arguments[Z];
        for (var J = 0, X = W.length; J < X; J++, I++) {
          Y[I] = W[J];
        }
      }
      return Y;
    };
    Wt = function (Q) {
      if (this instanceof Wt) {
        this.v = Q;
        return this;
      } else {
        return new Wt(Q);
      }
    };
    Fv2 = function (Q, Z, G) {
      if (!Symbol.asyncIterator) {
        throw new TypeError("Symbol.asyncIterator is not defined.");
      }
      var Y = G.apply(Q, Z || []);
      var I;
      var W = [];
      I = {};
      J("next");
      J("throw");
      J("return");
      I[Symbol.asyncIterator] = function () {
        return this;
      };
      return I;
      function J(z) {
        if (Y[z]) {
          I[z] = function (D) {
            return new Promise(function (C, w) {
              if (!(W.push([z, D, C, w]) > 1)) {
                X(z, D);
              }
            });
          };
        }
      }
      function X(z, D) {
        try {
          F(Y[z](D));
        } catch (C) {
          H(W[0][3], C);
        }
      }
      function F(z) {
        if (z.value instanceof Wt) {
          Promise.resolve(z.value.v).then(V, K);
        } else {
          H(W[0][2], z);
        }
      }
      function V(z) {
        X("next", z);
      }
      function K(z) {
        X("throw", z);
      }
      function H(z, D) {
        z(D);
        W.shift();
        if (W.length) {
          X(W[0][0], W[0][1]);
        }
      }
    };
    Vv2 = function (Q) {
      var Z;
      var G;
      Z = {};
      Y("next");
      Y("throw", function (I) {
        throw I;
      });
      Y("return");
      Z[Symbol.iterator] = function () {
        return this;
      };
      return Z;
      function Y(I, W) {
        Z[I] = Q[I] ? function (J) {
          if (G = !G) {
            return {
              value: Wt(Q[I](J)),
              done: I === "return"
            };
          } else if (W) {
            return W(J);
          } else {
            return J;
          }
        } : W;
      }
    };
    Kv2 = function (Q) {
      if (!Symbol.asyncIterator) {
        throw new TypeError("Symbol.asyncIterator is not defined.");
      }
      var Z = Q[Symbol.asyncIterator];
      var G;
      if (Z) {
        return Z.call(Q);
      } else {
        Q = typeof FP1 === "function" ? FP1(Q) : Q[Symbol.iterator]();
        G = {};
        Y("next");
        Y("throw");
        Y("return");
        G[Symbol.asyncIterator] = function () {
          return this;
        };
        return G;
      }
      function Y(W) {
        G[W] = Q[W] && function (J) {
          return new Promise(function (X, F) {
            J = Q[W](J);
            I(X, F, J.done, J.value);
          });
        };
      }
      function I(W, J, X, F) {
        Promise.resolve(F).then(function (V) {
          W({
            value: V,
            done: X
          });
        }, J);
      }
    };
    Hv2 = function (Q, Z) {
      if (Object.defineProperty) {
        Object.defineProperty(Q, "raw", {
          value: Z
        });
      } else {
        Q.raw = Z;
      }
      return Q;
    };
    zv2 = function (Q) {
      if (Q && Q.__esModule) {
        return Q;
      }
      var Z = {};
      if (Q != null) {
        for (var G in Q) {
          if (Object.hasOwnProperty.call(Q, G)) {
            Z[G] = Q[G];
          }
        }
      }
      Z.default = Q;
      return Z;
    };
    Dv2 = function (Q) {
      if (Q && Q.__esModule) {
        return Q;
      } else {
        return {
          default: Q
        };
      }
    };
    Cv2 = function (Q, Z) {
      if (!Z.has(Q)) {
        throw new TypeError("attempted to get private field on non-instance");
      }
      return Z.get(Q);
    };
    Uv2 = function (Q, Z, G) {
      if (!Z.has(Q)) {
        throw new TypeError("attempted to set private field on non-instance");
      }
      Z.set(Q, G);
      return G;
    };
    A("__extends", ex2);
    A("__assign", Av2);
    A("__rest", Bv2);
    A("__decorate", Qv2);
    A("__param", Zv2);
    A("__metadata", Gv2);
    A("__awaiter", Yv2);
    A("__generator", Iv2);
    A("__exportStar", Wv2);
    A("__createBinding", Ev2);
    A("__values", FP1);
    A("__read", mJ0);
    A("__spread", Jv2);
    A("__spreadArrays", Xv2);
    A("__await", Wt);
    A("__asyncGenerator", Fv2);
    A("__asyncDelegator", Vv2);
    A("__asyncValues", Kv2);
    A("__makeTemplateObject", Hv2);
    A("__importStar", zv2);
    A("__importDefault", Dv2);
    A("__classPrivateFieldGet", Cv2);
    A("__classPrivateFieldSet", Uv2);
  });
}