(dy1, k0B) => {
  (function (A, B) {
    if (typeof dy1 === "object" && typeof k0B !== "undefined") {
      B(dy1);
    } else if (typeof define === "function" && define.amd) {
      define(["exports"], B);
    } else {
      B(A.URI = A.URI || {});
    }
  })(dy1, function (A) {
    function B() {
      for (var p1 = arguments.length, q1 = Array(p1), Q0 = 0; Q0 < p1; Q0++) {
        q1[Q0] = arguments[Q0];
      }
      if (q1.length > 1) {
        q1[0] = q1[0].slice(0, -1);
        var h0 = q1.length - 1;
        for (var d0 = 1; d0 < h0; ++d0) {
          q1[d0] = q1[d0].slice(1, -1);
        }
        q1[h0] = q1[h0].slice(1);
        return q1.join("");
      } else {
        return q1[0];
      }
    }
    function Q(p1) {
      return "(?:" + p1 + ")";
    }
    function Z(p1) {
      if (p1 === undefined) {
        return "undefined";
      } else if (p1 === null) {
        return "null";
      } else {
        return Object.prototype.toString.call(p1).split(" ").pop().split("]").shift().toLowerCase();
      }
    }
    function G(p1) {
      return p1.toUpperCase();
    }
    function Y(p1) {
      if (p1 !== undefined && p1 !== null) {
        if (p1 instanceof Array) {
          return p1;
        } else if (typeof p1.length !== "number" || p1.split || p1.setInterval || p1.call) {
          return [p1];
        } else {
          return Array.prototype.slice.call(p1);
        }
      } else {
        return [];
      }
    }
    function I(p1, q1) {
      var Q0 = p1;
      if (q1) {
        for (var h0 in q1) {
          Q0[h0] = q1[h0];
        }
      }
      return Q0;
    }
    function W(p1) {
      var q1 = "[A-Za-z]";
      var Q0 = "[\\x0D]";
      var h0 = "[0-9]";
      var d0 = "[\\x22]";
      var nA = B(h0, "[A-Fa-f]");
      var ZB = "[\\x0A]";
      var OQ = "[\\x20]";
      var q9 = Q(Q("%[EFef]" + nA + "%" + nA + nA + "%" + nA + nA) + "|" + Q("%[89A-Fa-f]" + nA + "%" + nA + nA) + "|" + Q("%" + nA + nA));
      var A4 = "[\\:\\/\\?\\#\\[\\]\\@]";
      var HQ = "[\\!\\$\\&\\'\\(\\)\\*\\+\\,\\;\\=]";
      var D4 = B(A4, HQ);
      var v4 = p1 ? "[\\xA0-\\u200D\\u2010-\\u2029\\u202F-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF]" : "[]";
      var K9 = p1 ? "[\\uE000-\\uF8FF]" : "[]";
      var GQ = B(q1, h0, "[\\-\\.\\_\\~]", v4);
      var B4 = Q(q1 + B(q1, h0, "[\\+\\-\\.]") + "*");
      var T1 = Q(Q(q9 + "|" + B(GQ, HQ, "[\\:]")) + "*");
      var b1 = Q(Q("25[0-5]") + "|" + Q("2[0-4]" + h0) + "|" + Q("1" + h0 + h0) + "|" + Q("[1-9]" + h0) + "|" + h0);
      var w0 = Q(Q("25[0-5]") + "|" + Q("2[0-4]" + h0) + "|" + Q("1" + h0 + h0) + "|" + Q("0?[1-9]" + h0) + "|0?0?" + h0);
      var _0 = Q(w0 + "\\." + w0 + "\\." + w0 + "\\." + w0);
      var U0 = Q(nA + "{1,4}");
      var g0 = Q(Q(U0 + "\\:" + U0) + "|" + _0);
      var VA = Q(Q(U0 + "\\:") + "{6}" + g0);
      var o0 = Q("\\:\\:" + Q(U0 + "\\:") + "{5}" + g0);
      var YA = Q(Q(U0) + "?\\:\\:" + Q(U0 + "\\:") + "{4}" + g0);
      var t0 = Q(Q(Q(U0 + "\\:") + "{0,1}" + U0) + "?\\:\\:" + Q(U0 + "\\:") + "{3}" + g0);
      var HA = Q(Q(Q(U0 + "\\:") + "{0,2}" + U0) + "?\\:\\:" + Q(U0 + "\\:") + "{2}" + g0);
      var $B = Q(Q(Q(U0 + "\\:") + "{0,3}" + U0) + "?\\:\\:" + U0 + "\\:" + g0);
      var O2 = Q(Q(Q(U0 + "\\:") + "{0,4}" + U0) + "?\\:\\:" + g0);
      var P2 = Q(Q(Q(U0 + "\\:") + "{0,5}" + U0) + "?\\:\\:" + U0);
      var U1 = Q(Q(Q(U0 + "\\:") + "{0,6}" + U0) + "?\\:\\:");
      var A0 = Q([VA, o0, YA, t0, HA, $B, O2, P2, U1].join("|"));
      var u1 = Q(Q(GQ + "|" + q9) + "+");
      var D0 = Q(A0 + "\\%25" + u1);
      var O0 = Q(A0 + Q("\\%25|\\%(?!" + nA + "{2})") + u1);
      var N0 = Q("[vV]" + nA + "+\\." + B(GQ, HQ, "[\\:]") + "+");
      var QA = Q("\\[" + Q(O0 + "|" + A0 + "|" + N0) + "\\]");
      var UA = Q(Q(q9 + "|" + B(GQ, HQ)) + "*");
      var JA = Q(QA + "|" + _0 + "(?!" + UA + ")|" + UA);
      var OA = Q(h0 + "*");
      var cA = Q(Q(T1 + "@") + "?" + JA + Q("\\:" + OA) + "?");
      var G2 = Q(q9 + "|" + B(GQ, HQ, "[\\:\\@]"));
      var FQ = Q(G2 + "*");
      var gQ = Q(G2 + "+");
      var P9 = Q(Q(q9 + "|" + B(GQ, HQ, "[\\@]")) + "+");
      var H9 = Q(Q("\\/" + FQ) + "*");
      var N9 = Q("\\/" + Q(gQ + H9) + "?");
      var T8 = Q(P9 + H9);
      var C3 = Q(gQ + H9);
      var U3 = "(?!" + G2 + ")";
      var FJ = Q(H9 + "|" + N9 + "|" + T8 + "|" + C3 + "|" + U3);
      var M7 = Q(Q(G2 + "|" + B("[\\/\\?]", K9)) + "*");
      var jZ = Q(Q(G2 + "|[\\/\\?]") + "*");
      var BG = Q(Q("\\/\\/" + cA + H9) + "|" + N9 + "|" + C3 + "|" + U3);
      var Q9 = Q(B4 + "\\:" + BG + Q("\\?" + M7) + "?" + Q("\\#" + jZ) + "?");
      var GW = Q(Q("\\/\\/" + cA + H9) + "|" + N9 + "|" + T8 + "|" + U3);
      var yA = Q(GW + Q("\\?" + M7) + "?" + Q("\\#" + jZ) + "?");
      var WB = Q(Q9 + "|" + yA);
      var aQ = Q(B4 + "\\:" + BG + Q("\\?" + M7) + "?");
      var cQ = "^(" + B4 + ")\\:" + Q(Q("\\/\\/(" + Q("(" + T1 + ")@") + "?(" + JA + ")" + Q("\\:(" + OA + ")") + "?)") + "?(" + H9 + "|" + N9 + "|" + C3 + "|" + U3 + ")") + Q("\\?(" + M7 + ")") + "?" + Q("\\#(" + jZ + ")") + "?$";
      var sQ = "^(){0}" + Q(Q("\\/\\/(" + Q("(" + T1 + ")@") + "?(" + JA + ")" + Q("\\:(" + OA + ")") + "?)") + "?(" + H9 + "|" + N9 + "|" + T8 + "|" + U3 + ")") + Q("\\?(" + M7 + ")") + "?" + Q("\\#(" + jZ + ")") + "?$";
      var L6 = "^(" + B4 + ")\\:" + Q(Q("\\/\\/(" + Q("(" + T1 + ")@") + "?(" + JA + ")" + Q("\\:(" + OA + ")") + "?)") + "?(" + H9 + "|" + N9 + "|" + C3 + "|" + U3 + ")") + Q("\\?(" + M7 + ")") + "?$";
      var M6 = "^" + Q("\\#(" + jZ + ")") + "?$";
      var P8 = "^" + Q("(" + T1 + ")@") + "?(" + JA + ")" + Q("\\:(" + OA + ")") + "?$";
      return {
        NOT_SCHEME: new RegExp(B("[^]", q1, h0, "[\\+\\-\\.]"), "g"),
        NOT_USERINFO: new RegExp(B("[^\\%\\:]", GQ, HQ), "g"),
        NOT_HOST: new RegExp(B("[^\\%\\[\\]\\:]", GQ, HQ), "g"),
        NOT_PATH: new RegExp(B("[^\\%\\/\\:\\@]", GQ, HQ), "g"),
        NOT_PATH_NOSCHEME: new RegExp(B("[^\\%\\/\\@]", GQ, HQ), "g"),
        NOT_QUERY: new RegExp(B("[^\\%]", GQ, HQ, "[\\:\\@\\/\\?]", K9), "g"),
        NOT_FRAGMENT: new RegExp(B("[^\\%]", GQ, HQ, "[\\:\\@\\/\\?]"), "g"),
        ESCAPE: new RegExp(B("[^]", GQ, HQ), "g"),
        UNRESERVED: new RegExp(GQ, "g"),
        OTHER_CHARS: new RegExp(B("[^\\%]", GQ, D4), "g"),
        PCT_ENCODED: new RegExp(q9, "g"),
        IPV4ADDRESS: new RegExp("^(" + _0 + ")$"),
        IPV6ADDRESS: new RegExp("^\\[?(" + A0 + ")" + Q(Q("\\%25|\\%(?!" + nA + "{2})") + "(" + u1 + ")") + "?\\]?$")
      };
    }
    var J = W(false);
    var X = W(true);
    var F = function () {
      function p1(q1, Q0) {
        var h0 = [];
        var d0 = true;
        var nA = false;
        var ZB = undefined;
        try {
          for (var OQ = q1[Symbol.iterator](), q9; !(d0 = (q9 = OQ.next()).done); d0 = true) {
            h0.push(q9.value);
            if (Q0 && h0.length === Q0) {
              break;
            }
          }
        } catch (A4) {
          nA = true;
          ZB = A4;
        } finally {
          try {
            if (!d0 && OQ.return) {
              OQ.return();
            }
          } finally {
            if (nA) {
              throw ZB;
            }
          }
        }
        return h0;
      }
      return function (q1, Q0) {
        if (Array.isArray(q1)) {
          return q1;
        } else if (Symbol.iterator in Object(q1)) {
          return p1(q1, Q0);
        } else {
          throw new TypeError("Invalid attempt to destructure non-iterable instance");
        }
      };
    }();
    function V(p1) {
      if (Array.isArray(p1)) {
        for (var q1 = 0, Q0 = Array(p1.length); q1 < p1.length; q1++) {
          Q0[q1] = p1[q1];
        }
        return Q0;
      } else {
        return Array.from(p1);
      }
    }
    var K = 2147483647;
    var H = 36;
    var z = 1;
    var D = 26;
    var C = 38;
    var w = 700;
    var L = 72;
    var N = 128;
    var T = "-";
    var M = /^xn--/;
    var P = /[^\0-\x7E]/;
    var _ = /[\x2E\u3002\uFF0E\uFF61]/g;
    var b = {
      overflow: "Overflow: input needs wider integers to process",
      "not-basic": "Illegal input >= 0x80 (not a basic code point)",
      "invalid-input": "Invalid input"
    };
    var j = H - z;
    var l = Math.floor;
    var u = String.fromCharCode;
    function o(p1) {
      throw new RangeError(b[p1]);
    }
    function m(p1, q1) {
      var Q0 = [];
      var h0 = p1.length;
      while (h0--) {
        Q0[h0] = q1(p1[h0]);
      }
      return Q0;
    }
    function S(p1, q1) {
      var Q0 = p1.split("@");
      var h0 = "";
      if (Q0.length > 1) {
        h0 = Q0[0] + "@";
        p1 = Q0[1];
      }
      p1 = p1.replace(_, ".");
      var d0 = p1.split(".");
      var nA = m(d0, q1).join(".");
      return h0 + nA;
    }
    function a(p1) {
      var q1 = [];
      var Q0 = 0;
      var h0 = p1.length;
      while (Q0 < h0) {
        var d0 = p1.charCodeAt(Q0++);
        if (d0 >= 55296 && d0 <= 56319 && Q0 < h0) {
          var nA = p1.charCodeAt(Q0++);
          if ((nA & 64512) == 56320) {
            q1.push(((d0 & 1023) << 10) + (nA & 1023) + 65536);
          } else {
            q1.push(d0);
            Q0--;
          }
        } else {
          q1.push(d0);
        }
      }
      return q1;
    }
    var W1 = function p1(q1) {
      return String.fromCodePoint.apply(String, V(q1));
    };
    var I1 = function p1(q1) {
      if (q1 - 48 < 10) {
        return q1 - 22;
      }
      if (q1 - 65 < 26) {
        return q1 - 65;
      }
      if (q1 - 97 < 26) {
        return q1 - 97;
      }
      return H;
    };
    var P1 = function p1(q1, Q0) {
      return q1 + 22 + (q1 < 26) * 75 - ((Q0 != 0) << 5);
    };
    var n1 = function p1(q1, Q0, h0) {
      var d0 = 0;
      q1 = h0 ? l(q1 / w) : q1 >> 1;
      q1 += l(q1 / Q0);
      for (; q1 > j * D >> 1; d0 += H) {
        q1 = l(q1 / j);
      }
      return l(d0 + (j + 1) * q1 / (q1 + C));
    };
    var Y0 = function p1(q1) {
      var Q0 = [];
      var h0 = q1.length;
      var d0 = 0;
      var nA = N;
      var ZB = L;
      var OQ = q1.lastIndexOf(T);
      if (OQ < 0) {
        OQ = 0;
      }
      for (var q9 = 0; q9 < OQ; ++q9) {
        if (q1.charCodeAt(q9) >= 128) {
          o("not-basic");
        }
        Q0.push(q1.charCodeAt(q9));
      }
      for (var A4 = OQ > 0 ? OQ + 1 : 0; A4 < h0;) {
        var HQ = d0;
        var D4 = 1;
        for (var v4 = H;; v4 += H) {
          if (A4 >= h0) {
            o("invalid-input");
          }
          var K9 = I1(q1.charCodeAt(A4++));
          if (K9 >= H || K9 > l((K - d0) / D4)) {
            o("overflow");
          }
          d0 += K9 * D4;
          var GQ = v4 <= ZB ? z : v4 >= ZB + D ? D : v4 - ZB;
          if (K9 < GQ) {
            break;
          }
          var B4 = H - GQ;
          if (D4 > l(K / B4)) {
            o("overflow");
          }
          D4 *= B4;
        }
        var T1 = Q0.length + 1;
        ZB = n1(d0 - HQ, T1, HQ == 0);
        if (l(d0 / T1) > K - nA) {
          o("overflow");
        }
        nA += l(d0 / T1);
        d0 %= T1;
        Q0.splice(d0++, 0, nA);
      }
      return String.fromCodePoint.apply(String, Q0);
    };
    var R0 = function p1(q1) {
      var Q0 = [];
      q1 = a(q1);
      var h0 = q1.length;
      var d0 = N;
      var nA = 0;
      var ZB = L;
      var OQ = true;
      var q9 = false;
      var A4 = undefined;
      try {
        for (var HQ = q1[Symbol.iterator](), D4; !(OQ = (D4 = HQ.next()).done); OQ = true) {
          var v4 = D4.value;
          if (v4 < 128) {
            Q0.push(u(v4));
          }
        }
      } catch (O0) {
        q9 = true;
        A4 = O0;
      } finally {
        try {
          if (!OQ && HQ.return) {
            HQ.return();
          }
        } finally {
          if (q9) {
            throw A4;
          }
        }
      }
      var K9 = Q0.length;
      var GQ = K9;
      if (K9) {
        Q0.push(T);
      }
      while (GQ < h0) {
        var B4 = K;
        var T1 = true;
        var b1 = false;
        var w0 = undefined;
        try {
          for (var _0 = q1[Symbol.iterator](), U0; !(T1 = (U0 = _0.next()).done); T1 = true) {
            var g0 = U0.value;
            if (g0 >= d0 && g0 < B4) {
              B4 = g0;
            }
          }
        } catch (O0) {
          b1 = true;
          w0 = O0;
        } finally {
          try {
            if (!T1 && _0.return) {
              _0.return();
            }
          } finally {
            if (b1) {
              throw w0;
            }
          }
        }
        var VA = GQ + 1;
        if (B4 - d0 > l((K - nA) / VA)) {
          o("overflow");
        }
        nA += (B4 - d0) * VA;
        d0 = B4;
        var o0 = true;
        var YA = false;
        var t0 = undefined;
        try {
          for (var HA = q1[Symbol.iterator](), $B; !(o0 = ($B = HA.next()).done); o0 = true) {
            var O2 = $B.value;
            if (O2 < d0 && ++nA > K) {
              o("overflow");
            }
            if (O2 == d0) {
              var P2 = nA;
              for (var U1 = H;; U1 += H) {
                var A0 = U1 <= ZB ? z : U1 >= ZB + D ? D : U1 - ZB;
                if (P2 < A0) {
                  break;
                }
                var u1 = P2 - A0;
                var D0 = H - A0;
                Q0.push(u(P1(A0 + u1 % D0, 0)));
                P2 = l(u1 / D0);
              }
              Q0.push(u(P1(P2, 0)));
              ZB = n1(nA, VA, GQ == K9);
              nA = 0;
              ++GQ;
            }
          }
        } catch (O0) {
          YA = true;
          t0 = O0;
        } finally {
          try {
            if (!o0 && HA.return) {
              HA.return();
            }
          } finally {
            if (YA) {
              throw t0;
            }
          }
        }
        ++nA;
        ++d0;
      }
      return Q0.join("");
    };
    var q0 = function p1(q1) {
      return S(q1, function (Q0) {
        if (M.test(Q0)) {
          return Y0(Q0.slice(4).toLowerCase());
        } else {
          return Q0;
        }
      });
    };
    var H1 = function p1(q1) {
      return S(q1, function (Q0) {
        if (P.test(Q0)) {
          return "xn--" + R0(Q0);
        } else {
          return Q0;
        }
      });
    };
    var m1 = {
      version: "2.1.0",
      ucs2: {
        decode: a,
        encode: W1
      },
      decode: Y0,
      encode: R0,
      toASCII: H1,
      toUnicode: q0
    };
    var k1 = {};
    function I0(p1) {
      var q1 = p1.charCodeAt(0);
      var Q0 = undefined;
      if (q1 < 16) {
        Q0 = "%0" + q1.toString(16).toUpperCase();
      } else if (q1 < 128) {
        Q0 = "%" + q1.toString(16).toUpperCase();
      } else if (q1 < 2048) {
        Q0 = "%" + (q1 >> 6 | 192).toString(16).toUpperCase() + "%" + (q1 & 63 | 128).toString(16).toUpperCase();
      } else {
        Q0 = "%" + (q1 >> 12 | 224).toString(16).toUpperCase() + "%" + (q1 >> 6 & 63 | 128).toString(16).toUpperCase() + "%" + (q1 & 63 | 128).toString(16).toUpperCase();
      }
      return Q0;
    }
    function F0(p1) {
      var q1 = "";
      var Q0 = 0;
      var h0 = p1.length;
      while (Q0 < h0) {
        var d0 = parseInt(p1.substr(Q0 + 1, 2), 16);
        if (d0 < 128) {
          q1 += String.fromCharCode(d0);
          Q0 += 3;
        } else if (d0 >= 194 && d0 < 224) {
          if (h0 - Q0 >= 6) {
            var nA = parseInt(p1.substr(Q0 + 4, 2), 16);
            q1 += String.fromCharCode((d0 & 31) << 6 | nA & 63);
          } else {
            q1 += p1.substr(Q0, 6);
          }
          Q0 += 6;
        } else if (d0 >= 224) {
          if (h0 - Q0 >= 9) {
            var ZB = parseInt(p1.substr(Q0 + 4, 2), 16);
            var OQ = parseInt(p1.substr(Q0 + 7, 2), 16);
            q1 += String.fromCharCode((d0 & 15) << 12 | (ZB & 63) << 6 | OQ & 63);
          } else {
            q1 += p1.substr(Q0, 9);
          }
          Q0 += 9;
        } else {
          q1 += p1.substr(Q0, 3);
          Q0 += 3;
        }
      }
      return q1;
    }
    function H0(p1, q1) {
      function Q0(h0) {
        var d0 = F0(h0);
        if (!d0.match(q1.UNRESERVED)) {
          return h0;
        } else {
          return d0;
        }
      }
      if (p1.scheme) {
        p1.scheme = String(p1.scheme).replace(q1.PCT_ENCODED, Q0).toLowerCase().replace(q1.NOT_SCHEME, "");
      }
      if (p1.userinfo !== undefined) {
        p1.userinfo = String(p1.userinfo).replace(q1.PCT_ENCODED, Q0).replace(q1.NOT_USERINFO, I0).replace(q1.PCT_ENCODED, G);
      }
      if (p1.host !== undefined) {
        p1.host = String(p1.host).replace(q1.PCT_ENCODED, Q0).toLowerCase().replace(q1.NOT_HOST, I0).replace(q1.PCT_ENCODED, G);
      }
      if (p1.path !== undefined) {
        p1.path = String(p1.path).replace(q1.PCT_ENCODED, Q0).replace(p1.scheme ? q1.NOT_PATH : q1.NOT_PATH_NOSCHEME, I0).replace(q1.PCT_ENCODED, G);
      }
      if (p1.query !== undefined) {
        p1.query = String(p1.query).replace(q1.PCT_ENCODED, Q0).replace(q1.NOT_QUERY, I0).replace(q1.PCT_ENCODED, G);
      }
      if (p1.fragment !== undefined) {
        p1.fragment = String(p1.fragment).replace(q1.PCT_ENCODED, Q0).replace(q1.NOT_FRAGMENT, I0).replace(q1.PCT_ENCODED, G);
      }
      return p1;
    }
    function A1(p1) {
      return p1.replace(/^0*(.*)/, "$1") || "0";
    }
    function G1(p1, q1) {
      var Q0 = p1.match(q1.IPV4ADDRESS) || [];
      var h0 = F(Q0, 2);
      var d0 = h0[1];
      if (d0) {
        return d0.split(".").map(A1).join(".");
      } else {
        return p1;
      }
    }
    function F1(p1, q1) {
      var Q0 = p1.match(q1.IPV6ADDRESS) || [];
      var h0 = F(Q0, 3);
      var d0 = h0[1];
      var nA = h0[2];
      if (d0) {
        var ZB = d0.toLowerCase().split("::").reverse();
        var OQ = F(ZB, 2);
        var q9 = OQ[0];
        var A4 = OQ[1];
        var HQ = A4 ? A4.split(":").map(A1) : [];
        var D4 = q9.split(":").map(A1);
        var v4 = q1.IPV4ADDRESS.test(D4[D4.length - 1]);
        var K9 = v4 ? 7 : 8;
        var GQ = D4.length - K9;
        var B4 = Array(K9);
        for (var T1 = 0; T1 < K9; ++T1) {
          B4[T1] = HQ[T1] || D4[GQ + T1] || "";
        }
        if (v4) {
          B4[K9 - 1] = G1(B4[K9 - 1], q1);
        }
        var b1 = B4.reduce(function (VA, o0, YA) {
          if (!o0 || o0 === "0") {
            var t0 = VA[VA.length - 1];
            if (t0 && t0.index + t0.length === YA) {
              t0.length++;
            } else {
              VA.push({
                index: YA,
                length: 1
              });
            }
          }
          return VA;
        }, []);
        var w0 = b1.sort(function (VA, o0) {
          return o0.length - VA.length;
        })[0];
        var _0 = undefined;
        if (w0 && w0.length > 1) {
          var U0 = B4.slice(0, w0.index);
          var g0 = B4.slice(w0.index + w0.length);
          _0 = U0.join(":") + "::" + g0.join(":");
        } else {
          _0 = B4.join(":");
        }
        if (nA) {
          _0 += "%" + nA;
        }
        return _0;
      } else {
        return p1;
      }
    }
    var h1 = /^(?:([^:\/?#]+):)?(?:\/\/((?:([^\/?#@]*)@)?(\[[^\/?#\]]+\]|[^\/?#:]*)(?:\:(\d*))?))?([^?#]*)(?:\?([^#]*))?(?:#((?:.|\n|\r)*))?/i;
    var N1 = "".match(/(){0}/)[1] === undefined;
    function y1(p1, q1 = {}) {
      var Q0 = {};
      var h0 = q1.iri !== false ? X : J;
      if (q1.reference === "suffix") {
        p1 = (q1.scheme ? q1.scheme + ":" : "") + "//" + p1;
      }
      var d0 = p1.match(h1);
      if (d0) {
        if (N1) {
          Q0.scheme = d0[1];
          Q0.userinfo = d0[3];
          Q0.host = d0[4];
          Q0.port = parseInt(d0[5], 10);
          Q0.path = d0[6] || "";
          Q0.query = d0[7];
          Q0.fragment = d0[8];
          if (isNaN(Q0.port)) {
            Q0.port = d0[5];
          }
        } else {
          Q0.scheme = d0[1] || undefined;
          Q0.userinfo = p1.indexOf("@") !== -1 ? d0[3] : undefined;
          Q0.host = p1.indexOf("//") !== -1 ? d0[4] : undefined;
          Q0.port = parseInt(d0[5], 10);
          Q0.path = d0[6] || "";
          Q0.query = p1.indexOf("?") !== -1 ? d0[7] : undefined;
          Q0.fragment = p1.indexOf("#") !== -1 ? d0[8] : undefined;
          if (isNaN(Q0.port)) {
            Q0.port = p1.match(/\/\/(?:.|\n)*\:(?:\/|\?|\#|$)/) ? d0[4] : undefined;
          }
        }
        if (Q0.host) {
          Q0.host = F1(G1(Q0.host, h0), h0);
        }
        if (Q0.scheme === undefined && Q0.userinfo === undefined && Q0.host === undefined && Q0.port === undefined && !Q0.path && Q0.query === undefined) {
          Q0.reference = "same-document";
        } else if (Q0.scheme === undefined) {
          Q0.reference = "relative";
        } else if (Q0.fragment === undefined) {
          Q0.reference = "absolute";
        } else {
          Q0.reference = "uri";
        }
        if (q1.reference && q1.reference !== "suffix" && q1.reference !== Q0.reference) {
          Q0.error = Q0.error || "URI is not a " + q1.reference + " reference.";
        }
        var nA = k1[(q1.scheme || Q0.scheme || "").toLowerCase()];
        if (!q1.unicodeSupport && (!nA || !nA.unicodeSupport)) {
          if (Q0.host && (q1.domainHost || nA && nA.domainHost)) {
            try {
              Q0.host = m1.toASCII(Q0.host.replace(h0.PCT_ENCODED, F0).toLowerCase());
            } catch (ZB) {
              Q0.error = Q0.error || "Host's domain name can not be converted to ASCII via punycode: " + ZB;
            }
          }
          H0(Q0, J);
        } else {
          H0(Q0, h0);
        }
        if (nA && nA.parse) {
          nA.parse(Q0, q1);
        }
      } else {
        Q0.error = Q0.error || "URI can not be parsed.";
      }
      return Q0;
    }
    function s1(p1, q1) {
      var Q0 = q1.iri !== false ? X : J;
      var h0 = [];
      if (p1.userinfo !== undefined) {
        h0.push(p1.userinfo);
        h0.push("@");
      }
      if (p1.host !== undefined) {
        h0.push(F1(G1(String(p1.host), Q0), Q0).replace(Q0.IPV6ADDRESS, function (d0, nA, ZB) {
          return "[" + nA + (ZB ? "%25" + ZB : "") + "]";
        }));
      }
      if (typeof p1.port === "number" || typeof p1.port === "string") {
        h0.push(":");
        h0.push(String(p1.port));
      }
      if (h0.length) {
        return h0.join("");
      } else {
        return undefined;
      }
    }
    var l1 = /^\.\.?\//;
    var B0 = /^\/\.(\/|$)/;
    var $0 = /^\/\.\.(\/|$)/;
    var C1 = /^\/?(?:.|\n)*?(?=\/|$)/;
    function r1(p1) {
      var q1 = [];
      while (p1.length) {
        if (p1.match(l1)) {
          p1 = p1.replace(l1, "");
        } else if (p1.match(B0)) {
          p1 = p1.replace(B0, "/");
        } else if (p1.match($0)) {
          p1 = p1.replace($0, "/");
          q1.pop();
        } else if (p1 === "." || p1 === "..") {
          p1 = "";
        } else {
          var Q0 = p1.match(C1);
          if (Q0) {
            var h0 = Q0[0];
            p1 = p1.slice(h0.length);
            q1.push(h0);
          } else {
            throw new Error("Unexpected dot segment condition");
          }
        }
      }
      return q1.join("");
    }
    function f0(p1, q1 = {}) {
      var Q0 = q1.iri ? X : J;
      var h0 = [];
      var d0 = k1[(q1.scheme || p1.scheme || "").toLowerCase()];
      if (d0 && d0.serialize) {
        d0.serialize(p1, q1);
      }
      if (p1.host) {
        if (Q0.IPV6ADDRESS.test(p1.host)) ;else if (q1.domainHost || d0 && d0.domainHost) {
          try {
            p1.host = !q1.iri ? m1.toASCII(p1.host.replace(Q0.PCT_ENCODED, F0).toLowerCase()) : m1.toUnicode(p1.host);
          } catch (OQ) {
            p1.error = p1.error || "Host's domain name can not be converted to " + (!q1.iri ? "ASCII" : "Unicode") + " via punycode: " + OQ;
          }
        }
      }
      H0(p1, Q0);
      if (q1.reference !== "suffix" && p1.scheme) {
        h0.push(p1.scheme);
        h0.push(":");
      }
      var nA = s1(p1, q1);
      if (nA !== undefined) {
        if (q1.reference !== "suffix") {
          h0.push("//");
        }
        h0.push(nA);
        if (p1.path && p1.path.charAt(0) !== "/") {
          h0.push("/");
        }
      }
      if (p1.path !== undefined) {
        var ZB = p1.path;
        if (!q1.absolutePath && (!d0 || !d0.absolutePath)) {
          ZB = r1(ZB);
        }
        if (nA === undefined) {
          ZB = ZB.replace(/^\/\//, "/%2F");
        }
        h0.push(ZB);
      }
      if (p1.query !== undefined) {
        h0.push("?");
        h0.push(p1.query);
      }
      if (p1.fragment !== undefined) {
        h0.push("#");
        h0.push(p1.fragment);
      }
      return h0.join("");
    }
    function T0(p1, q1, Q0 = {}) {
      var h0 = arguments[3];
      var d0 = {};
      if (!h0) {
        p1 = y1(f0(p1, Q0), Q0);
        q1 = y1(f0(q1, Q0), Q0);
      }
      Q0 = Q0 || {};
      if (!Q0.tolerant && q1.scheme) {
        d0.scheme = q1.scheme;
        d0.userinfo = q1.userinfo;
        d0.host = q1.host;
        d0.port = q1.port;
        d0.path = r1(q1.path || "");
        d0.query = q1.query;
      } else {
        if (q1.userinfo !== undefined || q1.host !== undefined || q1.port !== undefined) {
          d0.userinfo = q1.userinfo;
          d0.host = q1.host;
          d0.port = q1.port;
          d0.path = r1(q1.path || "");
          d0.query = q1.query;
        } else {
          if (!q1.path) {
            d0.path = p1.path;
            if (q1.query !== undefined) {
              d0.query = q1.query;
            } else {
              d0.query = p1.query;
            }
          } else {
            if (q1.path.charAt(0) === "/") {
              d0.path = r1(q1.path);
            } else {
              if ((p1.userinfo !== undefined || p1.host !== undefined || p1.port !== undefined) && !p1.path) {
                d0.path = "/" + q1.path;
              } else if (!p1.path) {
                d0.path = q1.path;
              } else {
                d0.path = p1.path.slice(0, p1.path.lastIndexOf("/") + 1) + q1.path;
              }
              d0.path = r1(d0.path);
            }
            d0.query = q1.query;
          }
          d0.userinfo = p1.userinfo;
          d0.host = p1.host;
          d0.port = p1.port;
        }
        d0.scheme = p1.scheme;
      }
      d0.fragment = q1.fragment;
      return d0;
    }
    function r0(p1, q1, Q0) {
      var h0 = I({
        scheme: "null"
      }, Q0);
      return f0(T0(y1(p1, h0), y1(q1, h0), h0, true), h0);
    }
    function MA(p1, q1) {
      if (typeof p1 === "string") {
        p1 = f0(y1(p1, q1), q1);
      } else if (Z(p1) === "object") {
        p1 = y1(f0(p1, q1), q1);
      }
      return p1;
    }
    function FA(p1, q1, Q0) {
      if (typeof p1 === "string") {
        p1 = f0(y1(p1, Q0), Q0);
      } else if (Z(p1) === "object") {
        p1 = f0(p1, Q0);
      }
      if (typeof q1 === "string") {
        q1 = f0(y1(q1, Q0), Q0);
      } else if (Z(q1) === "object") {
        q1 = f0(q1, Q0);
      }
      return p1 === q1;
    }
    function vA(p1, q1) {
      return p1 && p1.toString().replace(!q1 || !q1.iri ? J.ESCAPE : X.ESCAPE, I0);
    }
    function fA(p1, q1) {
      return p1 && p1.toString().replace(!q1 || !q1.iri ? J.PCT_ENCODED : X.PCT_ENCODED, F0);
    }
    var QB = {
      scheme: "http",
      domainHost: true,
      parse: function p1(q1, Q0) {
        if (!q1.host) {
          q1.error = q1.error || "HTTP URIs must have a host.";
        }
        return q1;
      },
      serialize: function p1(q1, Q0) {
        var h0 = String(q1.scheme).toLowerCase() === "https";
        if (q1.port === (h0 ? 443 : 80) || q1.port === "") {
          q1.port = undefined;
        }
        if (!q1.path) {
          q1.path = "/";
        }
        return q1;
      }
    };
    var Q5 = {
      scheme: "https",
      domainHost: QB.domainHost,
      parse: QB.parse,
      serialize: QB.serialize
    };
    function mA(p1) {
      if (typeof p1.secure === "boolean") {
        return p1.secure;
      } else {
        return String(p1.scheme).toLowerCase() === "wss";
      }
    }
    var Z2 = {
      scheme: "ws",
      domainHost: true,
      parse: function p1(q1, Q0) {
        var h0 = q1;
        h0.secure = mA(h0);
        h0.resourceName = (h0.path || "/") + (h0.query ? "?" + h0.query : "");
        h0.path = undefined;
        h0.query = undefined;
        return h0;
      },
      serialize: function p1(q1, Q0) {
        if (q1.port === (mA(q1) ? 443 : 80) || q1.port === "") {
          q1.port = undefined;
        }
        if (typeof q1.secure === "boolean") {
          q1.scheme = q1.secure ? "wss" : "ws";
          q1.secure = undefined;
        }
        if (q1.resourceName) {
          var h0 = q1.resourceName.split("?");
          var d0 = F(h0, 2);
          var nA = d0[0];
          var ZB = d0[1];
          q1.path = nA && nA !== "/" ? nA : undefined;
          q1.query = ZB;
          q1.resourceName = undefined;
        }
        q1.fragment = undefined;
        return q1;
      }
    };
    var B2 = {
      scheme: "wss",
      domainHost: Z2.domainHost,
      parse: Z2.parse,
      serialize: Z2.serialize
    };
    var F2 = {};
    var bA = true;
    var T2 = "[A-Za-z0-9\\-\\.\\_\\~" + (bA ? "\\xA0-\\u200D\\u2010-\\u2029\\u202F-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF" : "") + "]";
    var dB = "[0-9A-Fa-f]";
    var x4 = Q(Q("%[EFef]" + dB + "%" + dB + dB + "%" + dB + dB) + "|" + Q("%[89A-Fa-f]" + dB + "%" + dB + dB) + "|" + Q("%" + dB + dB));
    var $6 = "[A-Za-z0-9\\!\\$\\%\\'\\*\\+\\-\\^\\_\\`\\{\\|\\}\\~]";
    var r8 = "[\\!\\$\\%\\'\\(\\)\\*\\+\\,\\-\\.0-9\\<\\>A-Z\\x5E-\\x7E]";
    var EB = B(r8, "[\\\"\\\\]");
    var w6 = "[\\!\\$\\'\\(\\)\\*\\+\\,\\;\\:\\@]";
    var H3 = new RegExp(T2, "g");
    var p6 = new RegExp(x4, "g");
    var q6 = new RegExp(B("[^]", $6, "[\\.]", "[\\\"]", EB), "g");
    var F8 = new RegExp(B("[^]", T2, w6), "g");
    var z3 = F8;
    function c7(p1) {
      var q1 = F0(p1);
      if (!q1.match(H3)) {
        return p1;
      } else {
        return q1;
      }
    }
    var D3 = {
      scheme: "mailto",
      parse: function p1(q1, Q0) {
        var h0 = q1;
        var d0 = h0.to = h0.path ? h0.path.split(",") : [];
        h0.path = undefined;
        if (h0.query) {
          var nA = false;
          var ZB = {};
          var OQ = h0.query.split("&");
          for (var q9 = 0, A4 = OQ.length; q9 < A4; ++q9) {
            var HQ = OQ[q9].split("=");
            switch (HQ[0]) {
              case "to":
                var D4 = HQ[1].split(",");
                for (var v4 = 0, K9 = D4.length; v4 < K9; ++v4) {
                  d0.push(D4[v4]);
                }
                break;
              case "subject":
                h0.subject = fA(HQ[1], Q0);
                break;
              case "body":
                h0.body = fA(HQ[1], Q0);
                break;
              default:
                nA = true;
                ZB[fA(HQ[0], Q0)] = fA(HQ[1], Q0);
                break;
            }
          }
          if (nA) {
            h0.headers = ZB;
          }
        }
        h0.query = undefined;
        for (var GQ = 0, B4 = d0.length; GQ < B4; ++GQ) {
          var T1 = d0[GQ].split("@");
          T1[0] = fA(T1[0]);
          if (!Q0.unicodeSupport) {
            try {
              T1[1] = m1.toASCII(fA(T1[1], Q0).toLowerCase());
            } catch (b1) {
              h0.error = h0.error || "Email address's domain name can not be converted to ASCII via punycode: " + b1;
            }
          } else {
            T1[1] = fA(T1[1], Q0).toLowerCase();
          }
          d0[GQ] = T1.join("@");
        }
        return h0;
      },
      serialize: function p1(q1, Q0) {
        var h0 = q1;
        var d0 = Y(q1.to);
        if (d0) {
          for (var nA = 0, ZB = d0.length; nA < ZB; ++nA) {
            var OQ = String(d0[nA]);
            var q9 = OQ.lastIndexOf("@");
            var A4 = OQ.slice(0, q9).replace(p6, c7).replace(p6, G).replace(q6, I0);
            var HQ = OQ.slice(q9 + 1);
            try {
              HQ = !Q0.iri ? m1.toASCII(fA(HQ, Q0).toLowerCase()) : m1.toUnicode(HQ);
            } catch (GQ) {
              h0.error = h0.error || "Email address's domain name can not be converted to " + (!Q0.iri ? "ASCII" : "Unicode") + " via punycode: " + GQ;
            }
            d0[nA] = A4 + "@" + HQ;
          }
          h0.path = d0.join(",");
        }
        var D4 = q1.headers = q1.headers || {};
        if (q1.subject) {
          D4.subject = q1.subject;
        }
        if (q1.body) {
          D4.body = q1.body;
        }
        var v4 = [];
        for (var K9 in D4) {
          if (D4[K9] !== F2[K9]) {
            v4.push(K9.replace(p6, c7).replace(p6, G).replace(F8, I0) + "=" + D4[K9].replace(p6, c7).replace(p6, G).replace(z3, I0));
          }
        }
        if (v4.length) {
          h0.query = v4.join("&");
        }
        return h0;
      }
    };
    var g9 = /^([^\:]+)\:(.*)/;
    var N6 = {
      scheme: "urn",
      parse: function p1(q1, Q0) {
        var h0 = q1.path && q1.path.match(g9);
        var d0 = q1;
        if (h0) {
          var nA = Q0.scheme || d0.scheme || "urn";
          var ZB = h0[1].toLowerCase();
          var OQ = h0[2];
          var q9 = nA + ":" + (Q0.nid || ZB);
          var A4 = k1[q9];
          d0.nid = ZB;
          d0.nss = OQ;
          d0.path = undefined;
          if (A4) {
            d0 = A4.parse(d0, Q0);
          }
        } else {
          d0.error = d0.error || "URN can not be parsed.";
        }
        return d0;
      },
      serialize: function p1(q1, Q0) {
        var h0 = Q0.scheme || q1.scheme || "urn";
        var d0 = q1.nid;
        var nA = h0 + ":" + (Q0.nid || d0);
        var ZB = k1[nA];
        if (ZB) {
          q1 = ZB.serialize(q1, Q0);
        }
        var OQ = q1;
        var q9 = q1.nss;
        OQ.path = (d0 || Q0.nid) + ":" + q9;
        return OQ;
      }
    };
    var o8 = /^[0-9A-Fa-f]{8}(?:\-[0-9A-Fa-f]{4}){3}\-[0-9A-Fa-f]{12}$/;
    var V2 = {
      scheme: "urn:uuid",
      parse: function p1(q1, Q0) {
        var h0 = q1;
        h0.uuid = h0.nss;
        h0.nss = undefined;
        if (!Q0.tolerant && (!h0.uuid || !h0.uuid.match(o8))) {
          h0.error = h0.error || "UUID is not valid.";
        }
        return h0;
      },
      serialize: function p1(q1, Q0) {
        var h0 = q1;
        h0.nss = (q1.uuid || "").toLowerCase();
        return h0;
      }
    };
    k1[QB.scheme] = QB;
    k1[Q5.scheme] = Q5;
    k1[Z2.scheme] = Z2;
    k1[B2.scheme] = B2;
    k1[D3.scheme] = D3;
    k1[N6.scheme] = N6;
    k1[V2.scheme] = V2;
    A.SCHEMES = k1;
    A.pctEncChar = I0;
    A.pctDecChars = F0;
    A.parse = y1;
    A.removeDotSegments = r1;
    A.serialize = f0;
    A.resolveComponents = T0;
    A.resolve = r0;
    A.normalize = MA;
    A.equal = FA;
    A.escapeComponent = vA;
    A.unescapeComponent = fA;
    Object.defineProperty(A, "__esModule", {
      value: true
    });
  });
}