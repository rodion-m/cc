(vV7, fqB) => {
  fqB.exports = rP;
  rP.filename = null;
  rP.defaults = {
    keepCase: false
  };
  var I75 = lw0();
  var _qB = Kv1();
  var xqB = Xv1();
  var vqB = Zv();
  var W75 = Zv1();
  var bqB = C11();
  var J75 = mw();
  var X75 = Yv1();
  var F75 = Gv1();
  var pw0 = lm();
  var iw0 = nW();
  var V75 = /^[1-9][0-9]*$/;
  var K75 = /^-?[1-9][0-9]*$/;
  var H75 = /^0[x][0-9a-fA-F]+$/;
  var z75 = /^-?0[x][0-9a-fA-F]+$/;
  var D75 = /^0[0-7]+$/;
  var C75 = /^-?0[0-7]+$/;
  var U75 = /^(?![eE])[0-9]*(?:\.[0-9]*)?(?:[eE][+-]?[0-9]+)?$/;
  var bM = /^[a-zA-Z_][a-zA-Z_0-9]*$/;
  var fM = /^(?:\.?[a-zA-Z_][a-zA-Z_0-9]*)(?:\.[a-zA-Z_][a-zA-Z_0-9]*)*$/;
  var E75 = /^(?:\.[a-zA-Z_][a-zA-Z_0-9]*)+$/;
  function rP(A, B, Q) {
    if (!(B instanceof _qB)) {
      Q = B;
      B = new _qB();
    }
    if (!Q) {
      Q = rP.defaults;
    }
    var Z = Q.preferTrailingComment || false;
    var G = I75(A, Q.alternateCommentMode || false);
    var Y = G.next;
    var I = G.push;
    var W = G.peek;
    var J = G.skip;
    var X = G.cmnt;
    var F = true;
    var V;
    var K;
    var H;
    var z;
    var D = false;
    var C = B;
    var w = Q.keepCase ? function (A1) {
      return A1;
    } : iw0.camelCase;
    function L(A1, G1, F1) {
      var h1 = rP.filename;
      if (!F1) {
        rP.filename = null;
      }
      return Error("illegal " + (G1 || "token") + " '" + A1 + "' (" + (h1 ? h1 + ", " : "") + "line " + G.line + ")");
    }
    function N() {
      var A1 = [];
      var G1;
      do {
        if ((G1 = Y()) !== "\"" && G1 !== "'") {
          throw L(G1);
        }
        A1.push(Y());
        J(G1);
        G1 = W();
      } while (G1 === "\"" || G1 === "'");
      return A1.join("");
    }
    function T(A1) {
      var G1 = Y();
      switch (G1) {
        case "'":
        case "\"":
          I(G1);
          return N();
        case "true":
        case "TRUE":
          return true;
        case "false":
        case "FALSE":
          return false;
      }
      try {
        return P(G1, true);
      } catch (F1) {
        if (A1 && fM.test(G1)) {
          return G1;
        }
        throw L(G1, "value");
      }
    }
    function M(A1, G1) {
      var F1;
      var h1;
      do {
        if (G1 && ((F1 = W()) === "\"" || F1 === "'")) {
          A1.push(N());
        } else {
          A1.push([h1 = _(Y()), J("to", true) ? _(Y()) : h1]);
        }
      } while (J(",", true));
      var N1 = {
        options: undefined
      };
      N1.setOption = function (y1, s1) {
        if (this.options === undefined) {
          this.options = {};
        }
        this.options[y1] = s1;
      };
      o(N1, function y1(s1) {
        if (s1 === "option") {
          Y0(N1, s1);
          J(";");
        } else {
          throw L(s1);
        }
      }, function y1() {
        m1(N1);
      });
    }
    function P(A1, G1) {
      var F1 = 1;
      if (A1.charAt(0) === "-") {
        F1 = -1;
        A1 = A1.substring(1);
      }
      switch (A1) {
        case "inf":
        case "INF":
        case "Inf":
          return F1 * Infinity;
        case "nan":
        case "NAN":
        case "Nan":
        case "NaN":
          return NaN;
        case "0":
          return 0;
      }
      if (V75.test(A1)) {
        return F1 * parseInt(A1, 10);
      }
      if (H75.test(A1)) {
        return F1 * parseInt(A1, 16);
      }
      if (D75.test(A1)) {
        return F1 * parseInt(A1, 8);
      }
      if (U75.test(A1)) {
        return F1 * parseFloat(A1);
      }
      throw L(A1, "number", G1);
    }
    function _(A1, G1) {
      switch (A1) {
        case "max":
        case "MAX":
        case "Max":
          return 536870911;
        case "0":
          return 0;
      }
      if (!G1 && A1.charAt(0) === "-") {
        throw L(A1, "id");
      }
      if (K75.test(A1)) {
        return parseInt(A1, 10);
      }
      if (z75.test(A1)) {
        return parseInt(A1, 16);
      }
      if (C75.test(A1)) {
        return parseInt(A1, 8);
      }
      throw L(A1, "id");
    }
    function b() {
      if (V !== undefined) {
        throw L("package");
      }
      V = Y();
      if (!fM.test(V)) {
        throw L(V, "name");
      }
      C = C.define(V);
      J(";");
    }
    function j() {
      var A1 = W();
      var G1;
      switch (A1) {
        case "weak":
          G1 = H ||= [];
          Y();
          break;
        case "public":
          Y();
        default:
          G1 = K ||= [];
          break;
      }
      A1 = N();
      J(";");
      G1.push(A1);
    }
    function l() {
      J("=");
      z = N();
      D = z === "proto3";
      if (!D && z !== "proto2") {
        throw L(z, "syntax");
      }
      B.setOption("syntax", z);
      J(";");
    }
    function u(A1, G1) {
      switch (G1) {
        case "option":
          Y0(A1, G1);
          J(";");
          return true;
        case "message":
          m(A1, G1);
          return true;
        case "enum":
          P1(A1, G1);
          return true;
        case "service":
          k1(A1, G1);
          return true;
        case "extend":
          F0(A1, G1);
          return true;
      }
      return false;
    }
    function o(A1, G1, F1) {
      var h1 = G.line;
      if (A1) {
        if (typeof A1.comment !== "string") {
          A1.comment = X();
        }
        A1.filename = rP.filename;
      }
      if (J("{", true)) {
        var N1;
        while ((N1 = Y()) !== "}") {
          G1(N1);
        }
        J(";", true);
      } else {
        if (F1) {
          F1();
        }
        J(";");
        if (A1 && (typeof A1.comment !== "string" || Z)) {
          A1.comment = X(h1) || A1.comment;
        }
      }
    }
    function m(A1, G1) {
      if (!bM.test(G1 = Y())) {
        throw L(G1, "type name");
      }
      var F1 = new xqB(G1);
      o(F1, function h1(N1) {
        if (u(F1, N1)) {
          return;
        }
        switch (N1) {
          case "map":
            W1(F1, N1);
            break;
          case "required":
          case "repeated":
            S(F1, N1);
            break;
          case "optional":
            if (D) {
              S(F1, "proto3_optional");
            } else {
              S(F1, "optional");
            }
            break;
          case "oneof":
            I1(F1, N1);
            break;
          case "extensions":
            M(F1.extensions ||= []);
            break;
          case "reserved":
            M(F1.reserved ||= [], true);
            break;
          default:
            if (!D || !fM.test(N1)) {
              throw L(N1);
            }
            I(N1);
            S(F1, "optional");
            break;
        }
      });
      A1.add(F1);
    }
    function S(A1, G1, F1) {
      var h1 = Y();
      if (h1 === "group") {
        a(A1, G1);
        return;
      }
      while (h1.endsWith(".") || W().startsWith(".")) {
        h1 += Y();
      }
      if (!fM.test(h1)) {
        throw L(h1, "type");
      }
      var N1 = Y();
      if (!bM.test(N1)) {
        throw L(N1, "name");
      }
      N1 = w(N1);
      J("=");
      var y1 = new vqB(N1, _(Y()), h1, G1, F1);
      o(y1, function l1(B0) {
        if (B0 === "option") {
          Y0(y1, B0);
          J(";");
        } else {
          throw L(B0);
        }
      }, function l1() {
        m1(y1);
      });
      if (G1 === "proto3_optional") {
        var s1 = new bqB("_" + N1);
        y1.setOption("proto3_optional", true);
        s1.add(y1);
        A1.add(s1);
      } else {
        A1.add(y1);
      }
      if (!D && y1.repeated && (pw0.packed[h1] !== undefined || pw0.basic[h1] === undefined)) {
        y1.setOption("packed", false, true);
      }
    }
    function a(A1, G1) {
      var F1 = Y();
      if (!bM.test(F1)) {
        throw L(F1, "name");
      }
      var h1 = iw0.lcFirst(F1);
      if (F1 === h1) {
        F1 = iw0.ucFirst(F1);
      }
      J("=");
      var N1 = _(Y());
      var y1 = new xqB(F1);
      y1.group = true;
      var s1 = new vqB(h1, N1, F1, G1);
      s1.filename = rP.filename;
      o(y1, function l1(B0) {
        switch (B0) {
          case "option":
            Y0(y1, B0);
            J(";");
            break;
          case "required":
          case "repeated":
            S(y1, B0);
            break;
          case "optional":
            if (D) {
              S(y1, "proto3_optional");
            } else {
              S(y1, "optional");
            }
            break;
          case "message":
            m(y1, B0);
            break;
          case "enum":
            P1(y1, B0);
            break;
          default:
            throw L(B0);
        }
      });
      A1.add(y1).add(s1);
    }
    function W1(A1) {
      J("<");
      var G1 = Y();
      if (pw0.mapKey[G1] === undefined) {
        throw L(G1, "type");
      }
      J(",");
      var F1 = Y();
      if (!fM.test(F1)) {
        throw L(F1, "type");
      }
      J(">");
      var h1 = Y();
      if (!bM.test(h1)) {
        throw L(h1, "name");
      }
      J("=");
      var N1 = new W75(w(h1), _(Y()), G1, F1);
      o(N1, function y1(s1) {
        if (s1 === "option") {
          Y0(N1, s1);
          J(";");
        } else {
          throw L(s1);
        }
      }, function y1() {
        m1(N1);
      });
      A1.add(N1);
    }
    function I1(A1, G1) {
      if (!bM.test(G1 = Y())) {
        throw L(G1, "name");
      }
      var F1 = new bqB(w(G1));
      o(F1, function h1(N1) {
        if (N1 === "option") {
          Y0(F1, N1);
          J(";");
        } else {
          I(N1);
          S(F1, "optional");
        }
      });
      A1.add(F1);
    }
    function P1(A1, G1) {
      if (!bM.test(G1 = Y())) {
        throw L(G1, "name");
      }
      var F1 = new J75(G1);
      o(F1, function h1(N1) {
        switch (N1) {
          case "option":
            Y0(F1, N1);
            J(";");
            break;
          case "reserved":
            M(F1.reserved ||= [], true);
            break;
          default:
            n1(F1, N1);
        }
      });
      A1.add(F1);
    }
    function n1(A1, G1) {
      if (!bM.test(G1)) {
        throw L(G1, "name");
      }
      J("=");
      var F1 = _(Y(), true);
      var h1 = {
        options: undefined
      };
      h1.setOption = function (N1, y1) {
        if (this.options === undefined) {
          this.options = {};
        }
        this.options[N1] = y1;
      };
      o(h1, function N1(y1) {
        if (y1 === "option") {
          Y0(h1, y1);
          J(";");
        } else {
          throw L(y1);
        }
      }, function N1() {
        m1(h1);
      });
      A1.add(G1, F1, h1.comment, h1.options);
    }
    function Y0(A1, G1) {
      var F1 = J("(", true);
      if (!fM.test(G1 = Y())) {
        throw L(G1, "name");
      }
      var h1 = G1;
      var N1 = h1;
      var y1;
      if (F1) {
        J(")");
        h1 = "(" + h1 + ")";
        N1 = h1;
        G1 = W();
        if (E75.test(G1)) {
          y1 = G1.slice(1);
          h1 += G1;
          Y();
        }
      }
      J("=");
      var s1 = R0(A1, h1);
      H1(A1, N1, s1, y1);
    }
    function R0(A1, G1) {
      if (J("{", true)) {
        var F1 = {};
        while (!J("}", true)) {
          if (!bM.test(H0 = Y())) {
            throw L(H0, "name");
          }
          if (H0 === null) {
            throw L(H0, "end of input");
          }
          var h1;
          var N1 = H0;
          J(":", true);
          if (W() === "{") {
            h1 = R0(A1, G1 + "." + H0);
          } else if (W() === "[") {
            h1 = [];
            var y1;
            if (J("[", true)) {
              do {
                y1 = T(true);
                h1.push(y1);
              } while (J(",", true));
              J("]");
              if (typeof y1 !== "undefined") {
                q0(A1, G1 + "." + H0, y1);
              }
            }
          } else {
            h1 = T(true);
            q0(A1, G1 + "." + H0, h1);
          }
          var s1 = F1[N1];
          if (s1) {
            h1 = [].concat(s1).concat(h1);
          }
          F1[N1] = h1;
          J(",", true);
          J(";", true);
        }
        return F1;
      }
      var l1 = T(true);
      q0(A1, G1, l1);
      return l1;
    }
    function q0(A1, G1, F1) {
      if (A1.setOption) {
        A1.setOption(G1, F1);
      }
    }
    function H1(A1, G1, F1, h1) {
      if (A1.setParsedOption) {
        A1.setParsedOption(G1, F1, h1);
      }
    }
    function m1(A1) {
      if (J("[", true)) {
        do {
          Y0(A1, "option");
        } while (J(",", true));
        J("]");
      }
      return A1;
    }
    function k1(A1, G1) {
      if (!bM.test(G1 = Y())) {
        throw L(G1, "service name");
      }
      var F1 = new X75(G1);
      o(F1, function h1(N1) {
        if (u(F1, N1)) {
          return;
        }
        if (N1 === "rpc") {
          I0(F1, N1);
        } else {
          throw L(N1);
        }
      });
      A1.add(F1);
    }
    function I0(A1, G1) {
      var F1 = X();
      var h1 = G1;
      if (!bM.test(G1 = Y())) {
        throw L(G1, "name");
      }
      var N1 = G1;
      var y1;
      var s1;
      var l1;
      var B0;
      J("(");
      if (J("stream", true)) {
        s1 = true;
      }
      if (!fM.test(G1 = Y())) {
        throw L(G1);
      }
      y1 = G1;
      J(")");
      J("returns");
      J("(");
      if (J("stream", true)) {
        B0 = true;
      }
      if (!fM.test(G1 = Y())) {
        throw L(G1);
      }
      l1 = G1;
      J(")");
      var $0 = new F75(N1, h1, y1, l1, s1, B0);
      $0.comment = F1;
      o($0, function C1(r1) {
        if (r1 === "option") {
          Y0($0, r1);
          J(";");
        } else {
          throw L(r1);
        }
      });
      A1.add($0);
    }
    function F0(A1, G1) {
      if (!fM.test(G1 = Y())) {
        throw L(G1, "reference");
      }
      var F1 = G1;
      o(null, function h1(N1) {
        switch (N1) {
          case "required":
          case "repeated":
            S(A1, N1, F1);
            break;
          case "optional":
            if (D) {
              S(A1, "proto3_optional", F1);
            } else {
              S(A1, "optional", F1);
            }
            break;
          default:
            if (!D || !fM.test(N1)) {
              throw L(N1);
            }
            I(N1);
            S(A1, "optional", F1);
            break;
        }
      });
    }
    var H0;
    while ((H0 = Y()) !== null) {
      switch (H0) {
        case "package":
          if (!F) {
            throw L(H0);
          }
          b();
          break;
        case "import":
          if (!F) {
            throw L(H0);
          }
          j();
          break;
        case "syntax":
          if (!F) {
            throw L(H0);
          }
          l();
          break;
        case "option":
          Y0(C, H0);
          J(";");
          break;
        default:
          if (u(C, H0)) {
            F = false;
            continue;
          }
          throw L(H0);
      }
    }
    rP.filename = null;
    return {
      package: V,
      imports: K,
      weakImports: H,
      syntax: z,
      root: B
    };
  }
}