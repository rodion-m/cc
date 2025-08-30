(VV7, bwB) => {
  var M55 = Infinity;
  var O55 = "[object Symbol]";
  var R55 = /[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g;
  var T55 = /[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g;
  var ox1 = "\\ud800-\\udfff";
  var wwB = "\\u0300-\\u036f\\ufe20-\\ufe23";
  var qwB = "\\u20d0-\\u20f0";
  var NwB = "\\u2700-\\u27bf";
  var LwB = "a-z\\xdf-\\xf6\\xf8-\\xff";
  var P55 = "\\xac\\xb1\\xd7\\xf7";
  var S55 = "\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf";
  var j55 = "\\u2000-\\u206f";
  var y55 = " \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000";
  var MwB = "A-Z\\xc0-\\xd6\\xd8-\\xde";
  var OwB = "\\ufe0e\\ufe0f";
  var RwB = P55 + S55 + j55 + y55;
  var Hw0 = "['’]";
  var k55 = "[" + ox1 + "]";
  var HwB = "[" + RwB + "]";
  var rx1 = "[" + wwB + qwB + "]";
  var TwB = "\\d+";
  var _55 = "[" + NwB + "]";
  var PwB = "[" + LwB + "]";
  var SwB = "[^" + ox1 + RwB + TwB + NwB + LwB + MwB + "]";
  var Kw0 = "\\ud83c[\\udffb-\\udfff]";
  var x55 = "(?:" + rx1 + "|" + Kw0 + ")";
  var jwB = "[^" + ox1 + "]";
  var zw0 = "(?:\\ud83c[\\udde6-\\uddff]){2}";
  var Dw0 = "[\\ud800-\\udbff][\\udc00-\\udfff]";
  var D11 = "[" + MwB + "]";
  var ywB = "\\u200d";
  var zwB = "(?:" + PwB + "|" + SwB + ")";
  var v55 = "(?:" + D11 + "|" + SwB + ")";
  var DwB = "(?:" + Hw0 + "(?:d|ll|m|re|s|t|ve))?";
  var CwB = "(?:" + Hw0 + "(?:D|LL|M|RE|S|T|VE))?";
  var kwB = x55 + "?";
  var _wB = "[" + OwB + "]?";
  var b55 = "(?:" + ywB + "(?:" + [jwB, zw0, Dw0].join("|") + ")" + _wB + kwB + ")*";
  var xwB = _wB + kwB + b55;
  var f55 = "(?:" + [_55, zw0, Dw0].join("|") + ")" + xwB;
  var h55 = "(?:" + [jwB + rx1 + "?", rx1, zw0, Dw0, k55].join("|") + ")";
  var g55 = RegExp(Hw0, "g");
  var u55 = RegExp(rx1, "g");
  var m55 = RegExp(Kw0 + "(?=" + Kw0 + ")|" + h55 + xwB, "g");
  var d55 = RegExp([D11 + "?" + PwB + "+" + DwB + "(?=" + [HwB, D11, "$"].join("|") + ")", v55 + "+" + CwB + "(?=" + [HwB, D11 + zwB, "$"].join("|") + ")", D11 + "?" + zwB + "+" + DwB, D11 + "+" + CwB, TwB, f55].join("|"), "g");
  var c55 = RegExp("[" + ywB + ox1 + wwB + qwB + OwB + "]");
  var l55 = /[a-z][A-Z]|[A-Z]{2,}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/;
  var p55 = {
    À: "A",
    Á: "A",
    Â: "A",
    Ã: "A",
    Ä: "A",
    Å: "A",
    à: "a",
    á: "a",
    â: "a",
    ã: "a",
    ä: "a",
    å: "a",
    Ç: "C",
    ç: "c",
    Ð: "D",
    ð: "d",
    È: "E",
    É: "E",
    Ê: "E",
    Ë: "E",
    è: "e",
    é: "e",
    ê: "e",
    ë: "e",
    Ì: "I",
    Í: "I",
    Î: "I",
    Ï: "I",
    ì: "i",
    í: "i",
    î: "i",
    ï: "i",
    Ñ: "N",
    ñ: "n",
    Ò: "O",
    Ó: "O",
    Ô: "O",
    Õ: "O",
    Ö: "O",
    Ø: "O",
    ò: "o",
    ó: "o",
    ô: "o",
    õ: "o",
    ö: "o",
    ø: "o",
    Ù: "U",
    Ú: "U",
    Û: "U",
    Ü: "U",
    ù: "u",
    ú: "u",
    û: "u",
    ü: "u",
    Ý: "Y",
    ý: "y",
    ÿ: "y",
    Æ: "Ae",
    æ: "ae",
    Þ: "Th",
    þ: "th",
    ß: "ss",
    Ā: "A",
    Ă: "A",
    Ą: "A",
    ā: "a",
    ă: "a",
    ą: "a",
    Ć: "C",
    Ĉ: "C",
    Ċ: "C",
    Č: "C",
    ć: "c",
    ĉ: "c",
    ċ: "c",
    č: "c",
    Ď: "D",
    Đ: "D",
    ď: "d",
    đ: "d",
    Ē: "E",
    Ĕ: "E",
    Ė: "E",
    Ę: "E",
    Ě: "E",
    ē: "e",
    ĕ: "e",
    ė: "e",
    ę: "e",
    ě: "e",
    Ĝ: "G",
    Ğ: "G",
    Ġ: "G",
    Ģ: "G",
    ĝ: "g",
    ğ: "g",
    ġ: "g",
    ģ: "g",
    Ĥ: "H",
    Ħ: "H",
    ĥ: "h",
    ħ: "h",
    Ĩ: "I",
    Ī: "I",
    Ĭ: "I",
    Į: "I",
    İ: "I",
    ĩ: "i",
    ī: "i",
    ĭ: "i",
    į: "i",
    ı: "i",
    Ĵ: "J",
    ĵ: "j",
    Ķ: "K",
    ķ: "k",
    ĸ: "k",
    Ĺ: "L",
    Ļ: "L",
    Ľ: "L",
    Ŀ: "L",
    Ł: "L",
    ĺ: "l",
    ļ: "l",
    ľ: "l",
    ŀ: "l",
    ł: "l",
    Ń: "N",
    Ņ: "N",
    Ň: "N",
    Ŋ: "N",
    ń: "n",
    ņ: "n",
    ň: "n",
    ŋ: "n",
    Ō: "O",
    Ŏ: "O",
    Ő: "O",
    ō: "o",
    ŏ: "o",
    ő: "o",
    Ŕ: "R",
    Ŗ: "R",
    Ř: "R",
    ŕ: "r",
    ŗ: "r",
    ř: "r",
    Ś: "S",
    Ŝ: "S",
    Ş: "S",
    Š: "S",
    ś: "s",
    ŝ: "s",
    ş: "s",
    š: "s",
    Ţ: "T",
    Ť: "T",
    Ŧ: "T",
    ţ: "t",
    ť: "t",
    ŧ: "t",
    Ũ: "U",
    Ū: "U",
    Ŭ: "U",
    Ů: "U",
    Ű: "U",
    Ų: "U",
    ũ: "u",
    ū: "u",
    ŭ: "u",
    ů: "u",
    ű: "u",
    ų: "u",
    Ŵ: "W",
    ŵ: "w",
    Ŷ: "Y",
    ŷ: "y",
    Ÿ: "Y",
    Ź: "Z",
    Ż: "Z",
    Ž: "Z",
    ź: "z",
    ż: "z",
    ž: "z",
    Ĳ: "IJ",
    ĳ: "ij",
    Œ: "Oe",
    œ: "oe",
    ŉ: "'n",
    ſ: "ss"
  };
  var i55 = typeof global == "object" && global && global.Object === Object && global;
  var n55 = typeof self == "object" && self && self.Object === Object && self;
  var a55 = i55 || n55 || Function("return this")();
  function s55(A, B, Q, Z) {
    var G = -1;
    var Y = A ? A.length : 0;
    if (Z && Y) {
      Q = A[++G];
    }
    while (++G < Y) {
      Q = B(Q, A[G], G, A);
    }
    return Q;
  }
  function r55(A) {
    return A.split("");
  }
  function o55(A) {
    return A.match(R55) || [];
  }
  function t55(A) {
    return function (B) {
      if (A == null) {
        return undefined;
      } else {
        return A[B];
      }
    };
  }
  var e55 = t55(p55);
  function vwB(A) {
    return c55.test(A);
  }
  function A85(A) {
    return l55.test(A);
  }
  function B85(A) {
    if (vwB(A)) {
      return Q85(A);
    } else {
      return r55(A);
    }
  }
  function Q85(A) {
    return A.match(m55) || [];
  }
  function Z85(A) {
    return A.match(d55) || [];
  }
  var G85 = Object.prototype;
  var Y85 = G85.toString;
  var UwB = a55.Symbol;
  var EwB = UwB ? UwB.prototype : undefined;
  var $wB = EwB ? EwB.toString : undefined;
  function I85(A, B, Q) {
    var Z = -1;
    var G = A.length;
    if (B < 0) {
      B = -B > G ? 0 : G + B;
    }
    Q = Q > G ? G : Q;
    if (Q < 0) {
      Q += G;
    }
    G = B > Q ? 0 : Q - B >>> 0;
    B >>>= 0;
    var Y = Array(G);
    while (++Z < G) {
      Y[Z] = A[Z + B];
    }
    return Y;
  }
  function W85(A) {
    if (typeof A == "string") {
      return A;
    }
    if (K85(A)) {
      if ($wB) {
        return $wB.call(A);
      } else {
        return "";
      }
    }
    var B = A + "";
    if (B == "0" && 1 / A == -M55) {
      return "-0";
    } else {
      return B;
    }
  }
  function J85(A, B, Q) {
    var Z = A.length;
    Q = Q === undefined ? Z : Q;
    if (!B && Q >= Z) {
      return A;
    } else {
      return I85(A, B, Q);
    }
  }
  function X85(A) {
    return function (B) {
      B = tx1(B);
      var Q = vwB(B) ? B85(B) : undefined;
      var Z = Q ? Q[0] : B.charAt(0);
      var G = Q ? J85(Q, 1).join("") : B.slice(1);
      return Z[A]() + G;
    };
  }
  function F85(A) {
    return function (B) {
      return s55(U85(D85(B).replace(g55, "")), A, "");
    };
  }
  function V85(A) {
    return !!A && typeof A == "object";
  }
  function K85(A) {
    return typeof A == "symbol" || V85(A) && Y85.call(A) == O55;
  }
  function tx1(A) {
    if (A == null) {
      return "";
    } else {
      return W85(A);
    }
  }
  var H85 = F85(function (A, B, Q) {
    B = B.toLowerCase();
    return A + (Q ? z85(B) : B);
  });
  function z85(A) {
    return C85(tx1(A).toLowerCase());
  }
  function D85(A) {
    A = tx1(A);
    return A && A.replace(T55, e55).replace(u55, "");
  }
  var C85 = X85("toUpperCase");
  function U85(A, B, Q) {
    A = tx1(A);
    B = Q ? undefined : B;
    if (B === undefined) {
      if (A85(A)) {
        return Z85(A);
      } else {
        return o55(A);
      }
    }
    return A.match(B) || [];
  }
  bwB.exports = H85;
}