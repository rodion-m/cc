(mi8, oc2) => {
  var hS1 = Object.prototype.hasOwnProperty;
  var rc2 = Object.prototype.toString;
  var lc2 = Object.defineProperty;
  var pc2 = Object.getOwnPropertyDescriptor;
  var ic2 = function A(B) {
    if (typeof Array.isArray === "function") {
      return Array.isArray(B);
    }
    return rc2.call(B) === "[object Array]";
  };
  var nc2 = function A(B) {
    if (!B || rc2.call(B) !== "[object Object]") {
      return false;
    }
    var Q = hS1.call(B, "constructor");
    var Z = B.constructor && B.constructor.prototype && hS1.call(B.constructor.prototype, "isPrototypeOf");
    if (B.constructor && !Q && !Z) {
      return false;
    }
    var G;
    for (G in B);
    return typeof G === "undefined" || hS1.call(B, G);
  };
  var ac2 = function A(B, Q) {
    if (lc2 && Q.name === "__proto__") {
      lc2(B, Q.name, {
        enumerable: true,
        configurable: true,
        value: Q.newValue,
        writable: true
      });
    } else {
      B[Q.name] = Q.newValue;
    }
  };
  var sc2 = function A(B, Q) {
    if (Q === "__proto__") {
      if (!hS1.call(B, Q)) {
        return;
      } else if (pc2) {
        return pc2(B, Q).value;
      }
    }
    return B[Q];
  };
  oc2.exports = function A() {
    var B;
    var Q;
    var Z;
    var G;
    var Y;
    var I;
    var W = arguments[0];
    var J = 1;
    var X = arguments.length;
    var F = false;
    if (typeof W === "boolean") {
      F = W;
      W = arguments[1] || {};
      J = 2;
    }
    if (W == null || typeof W !== "object" && typeof W !== "function") {
      W = {};
    }
    for (; J < X; ++J) {
      B = arguments[J];
      if (B != null) {
        for (Q in B) {
          Z = sc2(W, Q);
          G = sc2(B, Q);
          if (W !== G) {
            if (F && G && (nc2(G) || (Y = ic2(G)))) {
              if (Y) {
                Y = false;
                I = Z && ic2(Z) ? Z : [];
              } else {
                I = Z && nc2(Z) ? Z : {};
              }
              ac2(W, {
                name: Q,
                newValue: A(F, I, G)
              });
            } else if (typeof G !== "undefined") {
              ac2(W, {
                name: Q,
                newValue: G
              });
            }
          }
        }
      }
    }
    return W;
  };
}