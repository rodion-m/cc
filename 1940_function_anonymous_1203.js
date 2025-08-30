(hM8, gN1) => {
  var YG2;
  var IG2;
  var WG2;
  var JG2;
  var XG2;
  var FG2;
  var VG2;
  var KG2;
  var HG2;
  var zG2;
  var DG2;
  var CG2;
  var UG2;
  var fN1;
  var e80;
  var EG2;
  var $G2;
  var wG2;
  var Hr;
  var qG2;
  var NG2;
  var LG2;
  var MG2;
  var OG2;
  var RG2;
  var TG2;
  var PG2;
  var SG2;
  var hN1;
  var jG2;
  var yG2;
  var kG2;
  (function (A) {
    var B = typeof global === "object" ? global : typeof self === "object" ? self : typeof this === "object" ? this : {};
    if (typeof define === "function" && define.amd) {
      define("tslib", ["exports"], function (Z) {
        A(Q(B, Q(Z)));
      });
    } else if (typeof gN1 === "object" && typeof hM8 === "object") {
      A(Q(B, Q(hM8)));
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
    } instanceof Array && function (Y, I) {
      Y.__proto__ = I;
    } || function (Y, I) {
      for (var W in I) {
        if (Object.prototype.hasOwnProperty.call(I, W)) {
          Y[W] = I[W];
        }
      }
    };
    YG2 = function (Y, I) {
      if (typeof I !== "function" && I !== null) {
        throw new TypeError("Class extends value " + String(I) + " is not a constructor or null");
      }
      B(Y, I);
      function W() {
        this.constructor = Y;
      }
      Y.prototype = I === null ? Object.create(I) : (W.prototype = I.prototype, new W());
    };
    IG2 = Object.assign || function (Y) {
      var I;
      for (var W = 1, J = arguments.length; W < J; W++) {
        I = arguments[W];
        for (var X in I) {
          if (Object.prototype.hasOwnProperty.call(I, X)) {
            Y[X] = I[X];
          }
        }
      }
      return Y;
    };
    WG2 = function (Y, I) {
      var W = {};
      for (var J in Y) {
        if (Object.prototype.hasOwnProperty.call(Y, J) && I.indexOf(J) < 0) {
          W[J] = Y[J];
        }
      }
      if (Y != null && typeof Object.getOwnPropertySymbols === "function") {
        for (var X = 0, J = Object.getOwnPropertySymbols(Y); X < J.length; X++) {
          if (I.indexOf(J[X]) < 0 && Object.prototype.propertyIsEnumerable.call(Y, J[X])) {
            W[J[X]] = Y[J[X]];
          }
        }
      }
      return W;
    };
    JG2 = function (Y, I, W, J) {
      var X = arguments.length;
      var F = X < 3 ? I : J === null ? J = Object.getOwnPropertyDescriptor(I, W) : J;
      var V;
      if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        F = Reflect.decorate(Y, I, W, J);
      } else {
        for (var K = Y.length - 1; K >= 0; K--) {
          if (V = Y[K]) {
            F = (X < 3 ? V(F) : X > 3 ? V(I, W, F) : V(I, W)) || F;
          }
        }
      }
      if (X > 3 && F) {
        Object.defineProperty(I, W, F);
      }
      return F;
    };
    XG2 = function (Y, I) {
      return function (W, J) {
        I(W, J, Y);
      };
    };
    FG2 = function (Y, I, W, J, X, F) {
      function V(P) {
        if (P !== undefined && typeof P !== "function") {
          throw new TypeError("Function expected");
        }
        return P;
      }
      var K = J.kind;
      var H = K === "getter" ? "get" : K === "setter" ? "set" : "value";
      var z = !I && Y ? J.static ? Y : Y.prototype : null;
      var D = I || (z ? Object.getOwnPropertyDescriptor(z, J.name) : {});
      var C;
      var w = false;
      for (var L = W.length - 1; L >= 0; L--) {
        var N = {};
        for (var T in J) {
          N[T] = T === "access" ? {} : J[T];
        }
        for (var T in J.access) {
          N.access[T] = J.access[T];
        }
        N.addInitializer = function (P) {
          if (w) {
            throw new TypeError("Cannot add initializers after decoration has completed");
          }
          F.push(V(P || null));
        };
        var M = W[L](K === "accessor" ? {
          get: D.get,
          set: D.set
        } : D[H], N);
        if (K === "accessor") {
          if (M === undefined) {
            continue;
          }
          if (M === null || typeof M !== "object") {
            throw new TypeError("Object expected");
          }
          if (C = V(M.get)) {
            D.get = C;
          }
          if (C = V(M.set)) {
            D.set = C;
          }
          if (C = V(M.init)) {
            X.unshift(C);
          }
        } else if (C = V(M)) {
          if (K === "field") {
            X.unshift(C);
          } else {
            D[H] = C;
          }
        }
      }
      if (z) {
        Object.defineProperty(z, J.name, D);
      }
      w = true;
    };
    VG2 = function (Y, I, W) {
      var J = arguments.length > 2;
      for (var X = 0; X < I.length; X++) {
        W = J ? I[X].call(Y, W) : I[X].call(Y);
      }
      if (J) {
        return W;
      } else {
        return undefined;
      }
    };
    KG2 = function (Y) {
      if (typeof Y === "symbol") {
        return Y;
      } else {
        return `${Y}`;
      }
    };
    HG2 = function (Y, I, W) {
      if (typeof I === "symbol") {
        I = I.description ? `[${I.description}]` : "";
      }
      return Object.defineProperty(Y, "name", {
        configurable: true,
        value: W ? `${W} ${I}` : I
      });
    };
    zG2 = function (Y, I) {
      if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(Y, I);
      }
    };
    DG2 = function (Y, I, W, J) {
      function X(F) {
        if (F instanceof W) {
          return F;
        } else {
          return new W(function (V) {
            V(F);
          });
        }
      }
      return new (W ||= Promise)(function (F, V) {
        function K(D) {
          try {
            z(J.next(D));
          } catch (C) {
            V(C);
          }
        }
        function H(D) {
          try {
            z(J.throw(D));
          } catch (C) {
            V(C);
          }
        }
        function z(D) {
          if (D.done) {
            F(D.value);
          } else {
            X(D.value).then(K, H);
          }
        }
        z((J = J.apply(Y, I || [])).next());
      });
    };
    CG2 = function (Y, I) {
      var W = {
        label: 0,
        sent: function () {
          if (F[0] & 1) {
            throw F[1];
          }
          return F[1];
        },
        trys: [],
        ops: []
      };
      var J;
      var X;
      var F;
      var V = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
      V.next = K(0);
      V.throw = K(1);
      V.return = K(2);
      if (typeof Symbol === "function") {
        V[Symbol.iterator] = function () {
          return this;
        };
      }
      return V;
      function K(z) {
        return function (D) {
          return H([z, D]);
        };
      }
      function H(z) {
        if (J) {
          throw new TypeError("Generator is already executing.");
        }
        while (V && (V = 0, z[0] && (W = 0)), W) {
          try {
            J = 1;
            if (X && (F = z[0] & 2 ? X.return : z[0] ? X.throw || ((F = X.return) && F.call(X), 0) : X.next) && !(F = F.call(X, z[1])).done) {
              return F;
            }
            X = 0;
            if (F) {
              z = [z[0] & 2, F.value];
            }
            switch (z[0]) {
              case 0:
              case 1:
                F = z;
                break;
              case 4:
                W.label++;
                return {
                  value: z[1],
                  done: false
                };
              case 5:
                W.label++;
                X = z[1];
                z = [0];
                continue;
              case 7:
                z = W.ops.pop();
                W.trys.pop();
                continue;
              default:
                if ((F = W.trys, !(F = F.length > 0 && F[F.length - 1])) && (z[0] === 6 || z[0] === 2)) {
                  W = 0;
                  continue;
                }
                if (z[0] === 3 && (!F || z[1] > F[0] && z[1] < F[3])) {
                  W.label = z[1];
                  break;
                }
                if (z[0] === 6 && W.label < F[1]) {
                  W.label = F[1];
                  F = z;
                  break;
                }
                if (F && W.label < F[2]) {
                  W.label = F[2];
                  W.ops.push(z);
                  break;
                }
                if (F[2]) {
                  W.ops.pop();
                }
                W.trys.pop();
                continue;
            }
            z = I.call(Y, W);
          } catch (D) {
            z = [6, D];
            X = 0;
          } finally {
            J = F = 0;
          }
        }
        if (z[0] & 5) {
          throw z[1];
        }
        return {
          value: z[0] ? z[1] : undefined,
          done: true
        };
      }
    };
    UG2 = function (Y, I) {
      for (var W in Y) {
        if (W !== "default" && !Object.prototype.hasOwnProperty.call(I, W)) {
          hN1(I, Y, W);
        }
      }
    };
    hN1 = Object.create ? function (Y, I, W, J = W) {
      var X = Object.getOwnPropertyDescriptor(I, W);
      if (!X || ("get" in X ? !I.__esModule : X.writable || X.configurable)) {
        X = {
          enumerable: true,
          get: function () {
            return I[W];
          }
        };
      }
      Object.defineProperty(Y, J, X);
    } : function (Y, I, W, J = W) {
      Y[J] = I[W];
    };
    fN1 = function (Y) {
      var I = typeof Symbol === "function" && Symbol.iterator;
      var W = I && Y[I];
      var J = 0;
      if (W) {
        return W.call(Y);
      }
      if (Y && typeof Y.length === "number") {
        return {
          next: function () {
            if (Y && J >= Y.length) {
              Y = undefined;
            }
            return {
              value: Y && Y[J++],
              done: !Y
            };
          }
        };
      }
      throw new TypeError(I ? "Object is not iterable." : "Symbol.iterator is not defined.");
    };
    e80 = function (Y, I) {
      var W = typeof Symbol === "function" && Y[Symbol.iterator];
      if (!W) {
        return Y;
      }
      var J = W.call(Y);
      var X;
      var F = [];
      var V;
      try {
        while ((I === undefined || I-- > 0) && !(X = J.next()).done) {
          F.push(X.value);
        }
      } catch (K) {
        V = {
          error: K
        };
      } finally {
        try {
          if (X && !X.done && (W = J.return)) {
            W.call(J);
          }
        } finally {
          if (V) {
            throw V.error;
          }
        }
      }
      return F;
    };
    EG2 = function () {
      var Y = [];
      for (var I = 0; I < arguments.length; I++) {
        Y = Y.concat(e80(arguments[I]));
      }
      return Y;
    };
    $G2 = function () {
      var Y = 0;
      for (var I = 0, W = arguments.length; I < W; I++) {
        Y += arguments[I].length;
      }
      var J = Array(Y);
      var X = 0;
      for (var I = 0; I < W; I++) {
        var F = arguments[I];
        for (var V = 0, K = F.length; V < K; V++, X++) {
          J[X] = F[V];
        }
      }
      return J;
    };
    wG2 = function (Y, I, W) {
      if (W || arguments.length === 2) {
        for (var J = 0, X = I.length, F; J < X; J++) {
          if (F || !(J in I)) {
            if (!F) {
              F = Array.prototype.slice.call(I, 0, J);
            }
            F[J] = I[J];
          }
        }
      }
      return Y.concat(F || Array.prototype.slice.call(I));
    };
    Hr = function (Y) {
      if (this instanceof Hr) {
        this.v = Y;
        return this;
      } else {
        return new Hr(Y);
      }
    };
    qG2 = function (Y, I, W) {
      if (!Symbol.asyncIterator) {
        throw new TypeError("Symbol.asyncIterator is not defined.");
      }
      var J = W.apply(Y, I || []);
      var X;
      var F = [];
      X = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype);
      K("next");
      K("throw");
      K("return", V);
      X[Symbol.asyncIterator] = function () {
        return this;
      };
      return X;
      function V(L) {
        return function (N) {
          return Promise.resolve(N).then(L, C);
        };
      }
      function K(L, N) {
        if (J[L]) {
          X[L] = function (T) {
            return new Promise(function (M, P) {
              if (!(F.push([L, T, M, P]) > 1)) {
                H(L, T);
              }
            });
          };
          if (N) {
            X[L] = N(X[L]);
          }
        }
      }
      function H(L, N) {
        try {
          z(J[L](N));
        } catch (T) {
          w(F[0][3], T);
        }
      }
      function z(L) {
        if (L.value instanceof Hr) {
          Promise.resolve(L.value.v).then(D, C);
        } else {
          w(F[0][2], L);
        }
      }
      function D(L) {
        H("next", L);
      }
      function C(L) {
        H("throw", L);
      }
      function w(L, N) {
        L(N);
        F.shift();
        if (F.length) {
          H(F[0][0], F[0][1]);
        }
      }
    };
    NG2 = function (Y) {
      var I;
      var W;
      I = {};
      J("next");
      J("throw", function (X) {
        throw X;
      });
      J("return");
      I[Symbol.iterator] = function () {
        return this;
      };
      return I;
      function J(X, F) {
        I[X] = Y[X] ? function (V) {
          if (W = !W) {
            return {
              value: Hr(Y[X](V)),
              done: false
            };
          } else if (F) {
            return F(V);
          } else {
            return V;
          }
        } : F;
      }
    };
    LG2 = function (Y) {
      if (!Symbol.asyncIterator) {
        throw new TypeError("Symbol.asyncIterator is not defined.");
      }
      var I = Y[Symbol.asyncIterator];
      var W;
      if (I) {
        return I.call(Y);
      } else {
        Y = typeof fN1 === "function" ? fN1(Y) : Y[Symbol.iterator]();
        W = {};
        J("next");
        J("throw");
        J("return");
        W[Symbol.asyncIterator] = function () {
          return this;
        };
        return W;
      }
      function J(F) {
        W[F] = Y[F] && function (V) {
          return new Promise(function (K, H) {
            V = Y[F](V);
            X(K, H, V.done, V.value);
          });
        };
      }
      function X(F, V, K, H) {
        Promise.resolve(H).then(function (z) {
          F({
            value: z,
            done: K
          });
        }, V);
      }
    };
    MG2 = function (Y, I) {
      if (Object.defineProperty) {
        Object.defineProperty(Y, "raw", {
          value: I
        });
      } else {
        Y.raw = I;
      }
      return Y;
    };
    var Q = Object.create ? function (Y, I) {
      Object.defineProperty(Y, "default", {
        enumerable: true,
        value: I
      });
    } : function (Y, I) {
      Y.default = I;
    };
    function Z(Y) {
      Z = Object.getOwnPropertyNames || function (I) {
        var W = [];
        for (var J in I) {
          if (Object.prototype.hasOwnProperty.call(I, J)) {
            W[W.length] = J;
          }
        }
        return W;
      };
      return Z(Y);
    }
    OG2 = function (Y) {
      if (Y && Y.__esModule) {
        return Y;
      }
      var I = {};
      if (Y != null) {
        for (var W = Z(Y), J = 0; J < W.length; J++) {
          if (W[J] !== "default") {
            hN1(I, Y, W[J]);
          }
        }
      }
      Q(I, Y);
      return I;
    };
    RG2 = function (Y) {
      if (Y && Y.__esModule) {
        return Y;
      } else {
        return {
          default: Y
        };
      }
    };
    TG2 = function (Y, I, W, J) {
      if (W === "a" && !J) {
        throw new TypeError("Private accessor was defined without a getter");
      }
      if (typeof I === "function" ? Y !== I || !J : !I.has(Y)) {
        throw new TypeError("Cannot read private member from an object whose class did not declare it");
      }
      if (W === "m") {
        return J;
      } else if (W === "a") {
        return J.call(Y);
      } else if (J) {
        return J.value;
      } else {
        return I.get(Y);
      }
    };
    PG2 = function (Y, I, W, J, X) {
      if (J === "m") {
        throw new TypeError("Private method is not writable");
      }
      if (J === "a" && !X) {
        throw new TypeError("Private accessor was defined without a setter");
      }
      if (typeof I === "function" ? Y !== I || !X : !I.has(Y)) {
        throw new TypeError("Cannot write private member to an object whose class did not declare it");
      }
      if (J === "a") {
        X.call(Y, W);
      } else if (X) {
        X.value = W;
      } else {
        I.set(Y, W);
      }
      return W;
    };
    SG2 = function (Y, I) {
      if (I === null || typeof I !== "object" && typeof I !== "function") {
        throw new TypeError("Cannot use 'in' operator on non-object");
      }
      if (typeof Y === "function") {
        return I === Y;
      } else {
        return Y.has(I);
      }
    };
    jG2 = function (Y, I, W) {
      if (I !== null && I !== undefined) {
        if (typeof I !== "object" && typeof I !== "function") {
          throw new TypeError("Object expected.");
        }
        var J;
        var X;
        if (W) {
          if (!Symbol.asyncDispose) {
            throw new TypeError("Symbol.asyncDispose is not defined.");
          }
          J = I[Symbol.asyncDispose];
        }
        if (J === undefined) {
          if (!Symbol.dispose) {
            throw new TypeError("Symbol.dispose is not defined.");
          }
          J = I[Symbol.dispose];
          if (W) {
            X = J;
          }
        }
        if (typeof J !== "function") {
          throw new TypeError("Object not disposable.");
        }
        if (X) {
          J = function () {
            try {
              X.call(this);
            } catch (F) {
              return Promise.reject(F);
            }
          };
        }
        Y.stack.push({
          value: I,
          dispose: J,
          async: W
        });
      } else if (W) {
        Y.stack.push({
          async: true
        });
      }
      return I;
    };
    var G = typeof SuppressedError === "function" ? SuppressedError : function (Y, I, W) {
      var J = new Error(W);
      J.name = "SuppressedError";
      J.error = Y;
      J.suppressed = I;
      return J;
    };
    yG2 = function (Y) {
      function I(F) {
        Y.error = Y.hasError ? new G(F, Y.error, "An error was suppressed during disposal.") : F;
        Y.hasError = true;
      }
      var W;
      var J = 0;
      function X() {
        while (W = Y.stack.pop()) {
          try {
            if (!W.async && J === 1) {
              J = 0;
              Y.stack.push(W);
              return Promise.resolve().then(X);
            }
            if (W.dispose) {
              var F = W.dispose.call(W.value);
              if (W.async) {
                J |= 2;
                return Promise.resolve(F).then(X, function (V) {
                  I(V);
                  return X();
                });
              }
            } else {
              J |= 1;
            }
          } catch (V) {
            I(V);
          }
        }
        if (J === 1) {
          if (Y.hasError) {
            return Promise.reject(Y.error);
          } else {
            return Promise.resolve();
          }
        }
        if (Y.hasError) {
          throw Y.error;
        }
      }
      return X();
    };
    kG2 = function (Y, I) {
      if (typeof Y === "string" && /^\.\.?\//.test(Y)) {
        return Y.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function (W, J, X, F, V) {
          if (J) {
            if (I) {
              return ".jsx";
            } else {
              return ".js";
            }
          } else if (X && (!F || !V)) {
            return W;
          } else {
            return X + F + "." + V.toLowerCase() + "js";
          }
        });
      }
      return Y;
    };
    A("__extends", YG2);
    A("__assign", IG2);
    A("__rest", WG2);
    A("__decorate", JG2);
    A("__param", XG2);
    A("__esDecorate", FG2);
    A("__runInitializers", VG2);
    A("__propKey", KG2);
    A("__setFunctionName", HG2);
    A("__metadata", zG2);
    A("__awaiter", DG2);
    A("__generator", CG2);
    A("__exportStar", UG2);
    A("__createBinding", hN1);
    A("__values", fN1);
    A("__read", e80);
    A("__spread", EG2);
    A("__spreadArrays", $G2);
    A("__spreadArray", wG2);
    A("__await", Hr);
    A("__asyncGenerator", qG2);
    A("__asyncDelegator", NG2);
    A("__asyncValues", LG2);
    A("__makeTemplateObject", MG2);
    A("__importStar", OG2);
    A("__importDefault", RG2);
    A("__classPrivateFieldGet", TG2);
    A("__classPrivateFieldSet", PG2);
    A("__classPrivateFieldIn", SG2);
    A("__addDisposableResource", jG2);
    A("__disposeResources", yG2);
    A("__rewriteRelativeImportExtension", kG2);
  });
}