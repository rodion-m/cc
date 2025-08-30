(Hn8, Hi2) => {
  var Zj1 = null;
  var sC6 = /(?:_|\\u005[Ff])(?:_|\\u005[Ff])(?:p|\\u0070)(?:r|\\u0072)(?:o|\\u006[Ff])(?:t|\\u0074)(?:o|\\u006[Ff])(?:_|\\u005[Ff])(?:_|\\u005[Ff])/;
  var rC6 = /(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)/;
  function oC6(A) {
    var B = {
      strict: false,
      storeAsString: false,
      alwaysParseAsBig: false,
      useNativeBigInt: false,
      protoAction: "error",
      constructorAction: "error"
    };
    if (A !== undefined && A !== null) {
      if (A.strict === true) {
        B.strict = true;
      }
      if (A.storeAsString === true) {
        B.storeAsString = true;
      }
      B.alwaysParseAsBig = A.alwaysParseAsBig === true ? A.alwaysParseAsBig : false;
      B.useNativeBigInt = A.useNativeBigInt === true ? A.useNativeBigInt : false;
      if (typeof A.constructorAction !== "undefined") {
        if (A.constructorAction === "error" || A.constructorAction === "ignore" || A.constructorAction === "preserve") {
          B.constructorAction = A.constructorAction;
        } else {
          throw new Error(`Incorrect value for constructorAction option, must be "error", "ignore" or undefined but passed ${A.constructorAction}`);
        }
      }
      if (typeof A.protoAction !== "undefined") {
        if (A.protoAction === "error" || A.protoAction === "ignore" || A.protoAction === "preserve") {
          B.protoAction = A.protoAction;
        } else {
          throw new Error(`Incorrect value for protoAction option, must be "error", "ignore" or undefined but passed ${A.protoAction}`);
        }
      }
    }
    var Q;
    var Z;
    var G = {
      "\"": "\"",
      "\\": "\\",
      "/": "/",
      b: "\b",
      f: "\f",
      n: `
`,
      r: "\r",
      t: "\t"
    };
    var Y;
    function I(D) {
      throw {
        name: "SyntaxError",
        message: D,
        at: Q,
        text: Y
      };
    }
    function W(D) {
      if (D && D !== Z) {
        I("Expected '" + D + "' instead of '" + Z + "'");
      }
      Z = Y.charAt(Q);
      Q += 1;
      return Z;
    }
    function J() {
      var D;
      var C = "";
      if (Z === "-") {
        C = "-";
        W("-");
      }
      while (Z >= "0" && Z <= "9") {
        C += Z;
        W();
      }
      if (Z === ".") {
        C += ".";
        while (W() && Z >= "0" && Z <= "9") {
          C += Z;
        }
      }
      if (Z === "e" || Z === "E") {
        C += Z;
        W();
        if (Z === "-" || Z === "+") {
          C += Z;
          W();
        }
        while (Z >= "0" && Z <= "9") {
          C += Z;
          W();
        }
      }
      D = +C;
      if (!isFinite(D)) {
        I("Bad number");
      } else {
        if (Zj1 == null) {
          Zj1 = XV0();
        }
        if (C.length > 15) {
          if (B.storeAsString) {
            return C;
          } else if (B.useNativeBigInt) {
            return BigInt(C);
          } else {
            return new Zj1(C);
          }
        } else if (!B.alwaysParseAsBig) {
          return D;
        } else if (B.useNativeBigInt) {
          return BigInt(D);
        } else {
          return new Zj1(D);
        }
      }
    }
    function X() {
      var D;
      var C;
      var w = "";
      var L;
      if (Z === "\"") {
        var N = Q;
        while (W()) {
          if (Z === "\"") {
            if (Q - 1 > N) {
              w += Y.substring(N, Q - 1);
            }
            W();
            return w;
          }
          if (Z === "\\") {
            if (Q - 1 > N) {
              w += Y.substring(N, Q - 1);
            }
            W();
            if (Z === "u") {
              L = 0;
              for (C = 0; C < 4; C += 1) {
                D = parseInt(W(), 16);
                if (!isFinite(D)) {
                  break;
                }
                L = L * 16 + D;
              }
              w += String.fromCharCode(L);
            } else if (typeof G[Z] === "string") {
              w += G[Z];
            } else {
              break;
            }
            N = Q;
          }
        }
      }
      I("Bad string");
    }
    function F() {
      while (Z && Z <= " ") {
        W();
      }
    }
    function V() {
      switch (Z) {
        case "t":
          W("t");
          W("r");
          W("u");
          W("e");
          return true;
        case "f":
          W("f");
          W("a");
          W("l");
          W("s");
          W("e");
          return false;
        case "n":
          W("n");
          W("u");
          W("l");
          W("l");
          return null;
      }
      I("Unexpected '" + Z + "'");
    }
    var K;
    function H() {
      var D = [];
      if (Z === "[") {
        W("[");
        F();
        if (Z === "]") {
          W("]");
          return D;
        }
        while (Z) {
          D.push(K());
          F();
          if (Z === "]") {
            W("]");
            return D;
          }
          W(",");
          F();
        }
      }
      I("Bad array");
    }
    function z() {
      var D;
      var C = Object.create(null);
      if (Z === "{") {
        W("{");
        F();
        if (Z === "}") {
          W("}");
          return C;
        }
        while (Z) {
          D = X();
          F();
          W(":");
          if (B.strict === true && Object.hasOwnProperty.call(C, D)) {
            I("Duplicate key \"" + D + "\"");
          }
          if (sC6.test(D) === true) {
            if (B.protoAction === "error") {
              I("Object contains forbidden prototype property");
            } else if (B.protoAction === "ignore") {
              K();
            } else {
              C[D] = K();
            }
          } else if (rC6.test(D) === true) {
            if (B.constructorAction === "error") {
              I("Object contains forbidden constructor property");
            } else if (B.constructorAction === "ignore") {
              K();
            } else {
              C[D] = K();
            }
          } else {
            C[D] = K();
          }
          F();
          if (Z === "}") {
            W("}");
            return C;
          }
          W(",");
          F();
        }
      }
      I("Bad object");
    }
    K = function () {
      F();
      switch (Z) {
        case "{":
          return z();
        case "[":
          return H();
        case "\"":
          return X();
        case "-":
          return J();
        default:
          if (Z >= "0" && Z <= "9") {
            return J();
          } else {
            return V();
          }
      }
    };
    return function (D, C) {
      var w;
      Y = D + "";
      Q = 0;
      Z = " ";
      w = K();
      F();
      if (Z) {
        I("Syntax error");
      }
      if (typeof C === "function") {
        return function L(N, T) {
          var M;
          var P;
          var _ = N[T];
          if (_ && typeof _ === "object") {
            Object.keys(_).forEach(function (b) {
              P = L(_, b);
              if (P !== undefined) {
                _[b] = P;
              } else {
                delete _[b];
              }
            });
          }
          return C.call(N, T, _);
        }({
          "": w
        }, "");
      } else {
        return w;
      }
    };
  }
  Hi2.exports = oC6;
}