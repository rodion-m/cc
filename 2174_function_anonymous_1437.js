(Sc8, fT1) => {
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
  var ly2;
  var py2;
  var iy2;
  var ny2;
  var ay2;
  var sy2;
  var ry2;
  var oy2;
  var ty2;
  var bT1;
  var CJ0;
  var ey2;
  var Ak2;
  var Gt;
  var Bk2;
  var Qk2;
  var Zk2;
  var Gk2;
  var Yk2;
  var Ik2;
  var Wk2;
  var Jk2;
  var Xk2;
  (function (A) {
    var B = typeof global === "object" ? global : typeof self === "object" ? self : typeof this === "object" ? this : {};
    if (typeof define === "function" && define.amd) {
      define("tslib", ["exports"], function (Z) {
        A(Q(B, Q(Z)));
      });
    } else if (typeof fT1 === "object" && typeof Sc8 === "object") {
      A(Q(B, Q(Sc8)));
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
    ly2 = function (Q, Z) {
      B(Q, Z);
      function G() {
        this.constructor = Q;
      }
      Q.prototype = Z === null ? Object.create(Z) : (G.prototype = Z.prototype, new G());
    };
    py2 = Object.assign || function (Q) {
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
    iy2 = function (Q, Z) {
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
    ny2 = function (Q, Z, G, Y) {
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
    ay2 = function (Q, Z) {
      return function (G, Y) {
        Z(G, Y, Q);
      };
    };
    sy2 = function (Q, Z) {
      if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(Q, Z);
      }
    };
    ry2 = function (Q, Z, G, Y) {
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
    oy2 = function (Q, Z) {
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
    Xk2 = function (Q, Z, G, Y = G) {
      Q[Y] = Z[G];
    };
    ty2 = function (Q, Z) {
      for (var G in Q) {
        if (G !== "default" && !Z.hasOwnProperty(G)) {
          Z[G] = Q[G];
        }
      }
    };
    bT1 = function (Q) {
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
    CJ0 = function (Q, Z) {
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
    ey2 = function () {
      var Q = [];
      for (var Z = 0; Z < arguments.length; Z++) {
        Q = Q.concat(CJ0(arguments[Z]));
      }
      return Q;
    };
    Ak2 = function () {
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
    Gt = function (Q) {
      if (this instanceof Gt) {
        this.v = Q;
        return this;
      } else {
        return new Gt(Q);
      }
    };
    Bk2 = function (Q, Z, G) {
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
        if (z.value instanceof Gt) {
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
    Qk2 = function (Q) {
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
              value: Gt(Q[I](J)),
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
    Zk2 = function (Q) {
      if (!Symbol.asyncIterator) {
        throw new TypeError("Symbol.asyncIterator is not defined.");
      }
      var Z = Q[Symbol.asyncIterator];
      var G;
      if (Z) {
        return Z.call(Q);
      } else {
        Q = typeof bT1 === "function" ? bT1(Q) : Q[Symbol.iterator]();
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
    Gk2 = function (Q, Z) {
      if (Object.defineProperty) {
        Object.defineProperty(Q, "raw", {
          value: Z
        });
      } else {
        Q.raw = Z;
      }
      return Q;
    };
    Yk2 = function (Q) {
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
    Ik2 = function (Q) {
      if (Q && Q.__esModule) {
        return Q;
      } else {
        return {
          default: Q
        };
      }
    };
    Wk2 = function (Q, Z) {
      if (!Z.has(Q)) {
        throw new TypeError("attempted to get private field on non-instance");
      }
      return Z.get(Q);
    };
    Jk2 = function (Q, Z, G) {
      if (!Z.has(Q)) {
        throw new TypeError("attempted to set private field on non-instance");
      }
      Z.set(Q, G);
      return G;
    };
    A("__extends", ly2);
    A("__assign", py2);
    A("__rest", iy2);
    A("__decorate", ny2);
    A("__param", ay2);
    A("__metadata", sy2);
    A("__awaiter", ry2);
    A("__generator", oy2);
    A("__exportStar", ty2);
    A("__createBinding", Xk2);
    A("__values", bT1);
    A("__read", CJ0);
    A("__spread", ey2);
    A("__spreadArrays", Ak2);
    A("__await", Gt);
    A("__asyncGenerator", Bk2);
    A("__asyncDelegator", Qk2);
    A("__asyncValues", Zk2);
    A("__makeTemplateObject", Gk2);
    A("__importStar", Yk2);
    A("__importDefault", Ik2);
    A("__classPrivateFieldGet", Wk2);
    A("__classPrivateFieldSet", Jk2);
  });
}