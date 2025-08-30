(u01, MbB) => {
  var Gh1 = Object.create(null, {
    location: {
      get: function () {
        throw new Error("window.location is not supported.");
      }
    }
  });
  function v$5(A, B) {
    return A.compareDocumentPosition(B);
  }
  function b$5(A, B) {
    if (v$5(A, B) & 2) {
      return 1;
    } else {
      return -1;
    }
  }
  function Ih1(A) {
    while ((A = A.nextSibling) && A.nodeType !== 1);
    return A;
  }
  function g01(A) {
    while ((A = A.previousSibling) && A.nodeType !== 1);
    return A;
  }
  function f$5(A) {
    if (A = A.firstChild) {
      while (A.nodeType !== 1 && (A = A.nextSibling));
    }
    return A;
  }
  function h$5(A) {
    if (A = A.lastChild) {
      while (A.nodeType !== 1 && (A = A.previousSibling));
    }
    return A;
  }
  function h01(A) {
    if (!A.parentNode) {
      return false;
    }
    var B = A.parentNode.nodeType;
    return B === 1 || B === 9;
  }
  function $bB(A) {
    if (!A) {
      return A;
    }
    var B = A[0];
    if (B === "\"" || B === "'") {
      if (A[A.length - 1] === B) {
        A = A.slice(1, -1);
      } else {
        A = A.slice(1);
      }
      return A.replace(w9.str_escape, function (Q) {
        var Z = /^\\(?:([0-9A-Fa-f]+)|([\r\n\f]+))/.exec(Q);
        if (!Z) {
          return Q.slice(1);
        }
        if (Z[2]) {
          return "";
        }
        var G = parseInt(Z[1], 16);
        if (String.fromCodePoint) {
          return String.fromCodePoint(G);
        } else {
          return String.fromCharCode(G);
        }
      });
    } else if (w9.ident.test(A)) {
      return lv(A);
    } else {
      return A;
    }
  }
  function lv(A) {
    return A.replace(w9.escape, function (B) {
      var Q = /^\\([0-9A-Fa-f]+)/.exec(B);
      if (!Q) {
        return B[1];
      }
      var Z = parseInt(Q[1], 16);
      if (String.fromCodePoint) {
        return String.fromCodePoint(Z);
      } else {
        return String.fromCharCode(Z);
      }
    });
  }
  var g$5 = function () {
    if (Array.prototype.indexOf) {
      return Array.prototype.indexOf;
    }
    return function (A, B) {
      var Q = this.length;
      while (Q--) {
        if (this[Q] === B) {
          return Q;
        }
      }
      return -1;
    };
  }();
  function qbB(A, B) {
    var Q = w9.inside.source.replace(/</g, A).replace(/>/g, B);
    return new RegExp(Q);
  }
  function RH(A, B, Q) {
    A = A.source;
    A = A.replace(B, Q.source || Q);
    return new RegExp(A);
  }
  function wbB(A, B) {
    return A.replace(/^(?:\w+:\/\/|\/+)/, "").replace(/(?:\/+|\/*#.*?)$/, "").split("/", B).join("/");
  }
  function u$5(A, B) {
    var Q = A.replace(/\s+/g, "");
    var Z;
    if (Q === "even") {
      Q = "2n+0";
    } else if (Q === "odd") {
      Q = "2n+1";
    } else if (Q.indexOf("n") === -1) {
      Q = "0n" + Q;
    }
    Z = /^([+-])?(\d+)?n([+-])?(\d+)?$/.exec(Q);
    return {
      group: Z[1] === "-" ? -(Z[2] || 1) : +(Z[2] || 1),
      offset: Z[4] ? Z[3] === "-" ? -Z[4] : +Z[4] : 0
    };
  }
  function gO0(A, B, Q) {
    var Z = u$5(A);
    var G = Z.group;
    var Y = Z.offset;
    var I = !Q ? f$5 : h$5;
    var W = !Q ? Ih1 : g01;
    return function (J) {
      if (!h01(J)) {
        return;
      }
      var X = I(J.parentNode);
      var F = 0;
      while (X) {
        if (B(X, J)) {
          F++;
        }
        if (X === J) {
          F -= Y;
          if (G && F) {
            return F % G === 0 && F < 0 === G < 0;
          } else {
            return !F;
          }
        }
        X = W(X);
      }
    };
  }
  var GJ = {
    "*": function () {
      return function () {
        return true;
      };
    }(),
    type: function (A) {
      A = A.toLowerCase();
      return function (B) {
        return B.nodeName.toLowerCase() === A;
      };
    },
    attr: function (A, B, Q, Z) {
      B = NbB[B];
      return function (G) {
        var Y;
        switch (A) {
          case "for":
            Y = G.htmlFor;
            break;
          case "class":
            Y = G.className;
            if (Y === "" && G.getAttribute("class") == null) {
              Y = null;
            }
            break;
          case "href":
          case "src":
            Y = G.getAttribute(A, 2);
            break;
          case "title":
            Y = G.getAttribute("title") || null;
            break;
          case "id":
          case "lang":
          case "dir":
          case "accessKey":
          case "hidden":
          case "tabIndex":
          case "style":
            if (G.getAttribute) {
              Y = G.getAttribute(A);
              break;
            }
          default:
            if (G.hasAttribute && !G.hasAttribute(A)) {
              break;
            }
            Y = G[A] ?? (G.getAttribute && G.getAttribute(A));
            break;
        }
        if (Y == null) {
          return;
        }
        Y = Y + "";
        if (Z) {
          Y = Y.toLowerCase();
          Q = Q.toLowerCase();
        }
        return B(Y, Q);
      };
    },
    ":first-child": function (A) {
      return !g01(A) && h01(A);
    },
    ":last-child": function (A) {
      return !Ih1(A) && h01(A);
    },
    ":only-child": function (A) {
      return !g01(A) && !Ih1(A) && h01(A);
    },
    ":nth-child": function (A, B) {
      return gO0(A, function () {
        return true;
      }, B);
    },
    ":nth-last-child": function (A) {
      return GJ[":nth-child"](A, true);
    },
    ":root": function (A) {
      return A.ownerDocument.documentElement === A;
    },
    ":empty": function (A) {
      return !A.firstChild;
    },
    ":not": function (A) {
      var B = mO0(A);
      return function (Q) {
        return !B(Q);
      };
    },
    ":first-of-type": function (A) {
      if (!h01(A)) {
        return;
      }
      var B = A.nodeName;
      while (A = g01(A)) {
        if (A.nodeName === B) {
          return;
        }
      }
      return true;
    },
    ":last-of-type": function (A) {
      if (!h01(A)) {
        return;
      }
      var B = A.nodeName;
      while (A = Ih1(A)) {
        if (A.nodeName === B) {
          return;
        }
      }
      return true;
    },
    ":only-of-type": function (A) {
      return GJ[":first-of-type"](A) && GJ[":last-of-type"](A);
    },
    ":nth-of-type": function (A, B) {
      return gO0(A, function (Q, Z) {
        return Q.nodeName === Z.nodeName;
      }, B);
    },
    ":nth-last-of-type": function (A) {
      return GJ[":nth-of-type"](A, true);
    },
    ":checked": function (A) {
      return !!A.checked || !!A.selected;
    },
    ":indeterminate": function (A) {
      return !GJ[":checked"](A);
    },
    ":enabled": function (A) {
      return !A.disabled && A.type !== "hidden";
    },
    ":disabled": function (A) {
      return !!A.disabled;
    },
    ":target": function (A) {
      return A.id === Gh1.location.hash.substring(1);
    },
    ":focus": function (A) {
      return A === A.ownerDocument.activeElement;
    },
    ":is": function (A) {
      return mO0(A);
    },
    ":matches": function (A) {
      return GJ[":is"](A);
    },
    ":nth-match": function (A, B) {
      var Q = A.split(/\s*,\s*/);
      var Z = Q.shift();
      var G = mO0(Q.join(","));
      return gO0(Z, G, B);
    },
    ":nth-last-match": function (A) {
      return GJ[":nth-match"](A, true);
    },
    ":links-here": function (A) {
      return A + "" === Gh1.location + "";
    },
    ":lang": function (A) {
      return function (B) {
        while (B) {
          if (B.lang) {
            return B.lang.indexOf(A) === 0;
          }
          B = B.parentNode;
        }
      };
    },
    ":dir": function (A) {
      return function (B) {
        while (B) {
          if (B.dir) {
            return B.dir === A;
          }
          B = B.parentNode;
        }
      };
    },
    ":scope": function (A, B) {
      var Q = B || A.ownerDocument;
      if (Q.nodeType === 9) {
        return A === Q.documentElement;
      }
      return A === Q;
    },
    ":any-link": function (A) {
      return typeof A.href === "string";
    },
    ":local-link": function (A) {
      if (A.nodeName) {
        return A.href && A.host === Gh1.location.host;
      }
      var B = +A + 1;
      return function (Q) {
        if (!Q.href) {
          return;
        }
        var Z = Gh1.location + "";
        var G = Q + "";
        return wbB(Z, B) === wbB(G, B);
      };
    },
    ":default": function (A) {
      return !!A.defaultSelected;
    },
    ":valid": function (A) {
      return A.willValidate || A.validity && A.validity.valid;
    },
    ":invalid": function (A) {
      return !GJ[":valid"](A);
    },
    ":in-range": function (A) {
      return A.value > A.min && A.value <= A.max;
    },
    ":out-of-range": function (A) {
      return !GJ[":in-range"](A);
    },
    ":required": function (A) {
      return !!A.required;
    },
    ":optional": function (A) {
      return !A.required;
    },
    ":read-only": function (A) {
      if (A.readOnly) {
        return true;
      }
      var B = A.getAttribute("contenteditable");
      var Q = A.contentEditable;
      var Z = A.nodeName.toLowerCase();
      Z = Z !== "input" && Z !== "textarea";
      return (Z || A.disabled) && B == null && Q !== "true";
    },
    ":read-write": function (A) {
      return !GJ[":read-only"](A);
    },
    ":hover": function () {
      throw new Error(":hover is not supported.");
    },
    ":active": function () {
      throw new Error(":active is not supported.");
    },
    ":link": function () {
      throw new Error(":link is not supported.");
    },
    ":visited": function () {
      throw new Error(":visited is not supported.");
    },
    ":column": function () {
      throw new Error(":column is not supported.");
    },
    ":nth-column": function () {
      throw new Error(":nth-column is not supported.");
    },
    ":nth-last-column": function () {
      throw new Error(":nth-last-column is not supported.");
    },
    ":current": function () {
      throw new Error(":current is not supported.");
    },
    ":past": function () {
      throw new Error(":past is not supported.");
    },
    ":future": function () {
      throw new Error(":future is not supported.");
    },
    ":contains": function (A) {
      return function (B) {
        var Q = B.innerText || B.textContent || B.value || "";
        return Q.indexOf(A) !== -1;
      };
    },
    ":has": function (A) {
      return function (B) {
        return LbB(A, B).length > 0;
      };
    }
  };
  var NbB = {
    "-": function () {
      return true;
    },
    "=": function (A, B) {
      return A === B;
    },
    "*=": function (A, B) {
      return A.indexOf(B) !== -1;
    },
    "~=": function (A, B) {
      var Q;
      var Z;
      var G;
      var Y;
      for (Z = 0;; Z = Q + 1) {
        Q = A.indexOf(B, Z);
        if (Q === -1) {
          return false;
        }
        G = A[Q - 1];
        Y = A[Q + B.length];
        if ((!G || G === " ") && (!Y || Y === " ")) {
          return true;
        }
      }
    },
    "|=": function (A, B) {
      var Q = A.indexOf(B);
      var Z;
      if (Q !== 0) {
        return;
      }
      Z = A[Q + B.length];
      return Z === "-" || !Z;
    },
    "^=": function (A, B) {
      return A.indexOf(B) === 0;
    },
    "$=": function (A, B) {
      var Q = A.lastIndexOf(B);
      return Q !== -1 && Q + B.length === A.length;
    },
    "!=": function (A, B) {
      return A !== B;
    }
  };
  var OI1 = {
    " ": function (A) {
      return function (B) {
        while (B = B.parentNode) {
          if (A(B)) {
            return B;
          }
        }
      };
    },
    ">": function (A) {
      return function (B) {
        if (B = B.parentNode) {
          return A(B) && B;
        }
      };
    },
    "+": function (A) {
      return function (B) {
        if (B = g01(B)) {
          return A(B) && B;
        }
      };
    },
    "~": function (A) {
      return function (B) {
        while (B = g01(B)) {
          if (A(B)) {
            return B;
          }
        }
      };
    },
    noop: function (A) {
      return function (B) {
        return A(B) && B;
      };
    },
    ref: function (A, B) {
      var Q;
      function Z(G) {
        var Y = G.ownerDocument;
        var I = Y.getElementsByTagName("*");
        var W = I.length;
        while (W--) {
          Q = I[W];
          if (Z.test(G)) {
            Q = null;
            return true;
          }
        }
        Q = null;
      }
      Z.combinator = function (G) {
        if (!Q || !Q.getAttribute) {
          return;
        }
        var Y = Q.getAttribute(B) || "";
        if (Y[0] === "#") {
          Y = Y.substring(1);
        }
        if (Y === G.id && A(Q)) {
          return Q;
        }
      };
      return Z;
    }
  };
  var w9 = {
    escape: /\\(?:[^0-9A-Fa-f\r\n]|[0-9A-Fa-f]{1,6}[\r\n\t ]?)/g,
    str_escape: /(escape)|\\(\n|\r\n?|\f)/g,
    nonascii: /[\u00A0-\uFFFF]/,
    cssid: /(?:(?!-?[0-9])(?:escape|nonascii|[-_a-zA-Z0-9])+)/,
    qname: /^ *(cssid|\*)/,
    simple: /^(?:([.#]cssid)|pseudo|attr)/,
    ref: /^ *\/(cssid)\/ */,
    combinator: /^(?: +([^ \w*.#\\]) +|( )+|([^ \w*.#\\]))(?! *$)/,
    attr: /^\[(cssid)(?:([^\w]?=)(inside))?\]/,
    pseudo: /^(:cssid)(?:\((inside)\))?/,
    inside: /(?:"(?:\\"|[^"])*"|'(?:\\'|[^'])*'|<[^"'>]*>|\\["'>]|[^"'>])*/,
    ident: /^(cssid)$/
  };
  w9.cssid = RH(w9.cssid, "nonascii", w9.nonascii);
  w9.cssid = RH(w9.cssid, "escape", w9.escape);
  w9.qname = RH(w9.qname, "cssid", w9.cssid);
  w9.simple = RH(w9.simple, "cssid", w9.cssid);
  w9.ref = RH(w9.ref, "cssid", w9.cssid);
  w9.attr = RH(w9.attr, "cssid", w9.cssid);
  w9.pseudo = RH(w9.pseudo, "cssid", w9.cssid);
  w9.inside = RH(w9.inside, `[^"'>]*`, w9.inside);
  w9.attr = RH(w9.attr, "inside", qbB("\\[", "\\]"));
  w9.pseudo = RH(w9.pseudo, "inside", qbB("\\(", "\\)"));
  w9.simple = RH(w9.simple, "pseudo", w9.pseudo);
  w9.simple = RH(w9.simple, "attr", w9.attr);
  w9.ident = RH(w9.ident, "cssid", w9.cssid);
  w9.str_escape = RH(w9.str_escape, "escape", w9.escape);
  function RI1(A) {
    var B = A.replace(/^\s+|\s+$/g, "");
    var Q;
    var Z = [];
    var G = [];
    var Y;
    var I;
    var W;
    var J;
    var X;
    while (B) {
      if (W = w9.qname.exec(B)) {
        B = B.substring(W[0].length);
        I = lv(W[1]);
        G.push(Yh1(I, true));
      } else if (W = w9.simple.exec(B)) {
        B = B.substring(W[0].length);
        I = "*";
        G.push(Yh1(I, true));
        G.push(Yh1(W));
      } else {
        throw new SyntaxError("Invalid selector.");
      }
      while (W = w9.simple.exec(B)) {
        B = B.substring(W[0].length);
        G.push(Yh1(W));
      }
      if (B[0] === "!") {
        B = B.substring(1);
        Y = d$5();
        Y.qname = I;
        G.push(Y.simple);
      }
      if (W = w9.ref.exec(B)) {
        B = B.substring(W[0].length);
        X = OI1.ref(uO0(G), lv(W[1]));
        Z.push(X.combinator);
        G = [];
        continue;
      }
      if (W = w9.combinator.exec(B)) {
        B = B.substring(W[0].length);
        J = W[1] || W[2] || W[3];
        if (J === ",") {
          Z.push(OI1.noop(uO0(G)));
          break;
        }
      } else {
        J = "noop";
      }
      if (!OI1[J]) {
        throw new SyntaxError("Bad combinator.");
      }
      Z.push(OI1[J](uO0(G)));
      G = [];
    }
    Q = m$5(Z);
    Q.qname = I;
    Q.sel = B;
    if (Y) {
      Y.lname = Q.qname;
      Y.test = Q;
      Y.qname = Y.qname;
      Y.sel = Q.sel;
      Q = Y;
    }
    if (X) {
      X.test = Q;
      X.qname = Q.qname;
      X.sel = Q.sel;
      Q = X;
    }
    return Q;
  }
  function Yh1(A, B) {
    if (B) {
      if (A === "*") {
        return GJ["*"];
      } else {
        return GJ.type(A);
      }
    }
    if (A[1]) {
      if (A[1][0] === ".") {
        return GJ.attr("class", "~=", lv(A[1].substring(1)), false);
      } else {
        return GJ.attr("id", "=", lv(A[1].substring(1)), false);
      }
    }
    if (A[2]) {
      if (A[3]) {
        return GJ[lv(A[2])]($bB(A[3]));
      } else {
        return GJ[lv(A[2])];
      }
    }
    if (A[4]) {
      var Q = A[6];
      var Z = /["'\s]\s*I$/i.test(Q);
      if (Z) {
        Q = Q.replace(/\s*I$/i, "");
      }
      return GJ.attr(lv(A[4]), A[5] || "-", $bB(Q), Z);
    }
    throw new SyntaxError("Unknown Selector.");
  }
  function uO0(A) {
    var B = A.length;
    var Q;
    if (B < 2) {
      return A[0];
    }
    return function (Z) {
      if (!Z) {
        return;
      }
      for (Q = 0; Q < B; Q++) {
        if (!A[Q](Z)) {
          return;
        }
      }
      return true;
    };
  }
  function m$5(A) {
    if (A.length < 2) {
      return function (B) {
        return !!A[0](B);
      };
    }
    return function (B) {
      var Q = A.length;
      while (Q--) {
        if (!(B = A[Q](B))) {
          return;
        }
      }
      return true;
    };
  }
  function d$5() {
    var A;
    function B(Q) {
      var Z = Q.ownerDocument;
      var G = Z.getElementsByTagName(B.lname);
      var Y = G.length;
      while (Y--) {
        if (B.test(G[Y]) && A === Q) {
          A = null;
          return true;
        }
      }
      A = null;
    }
    B.simple = function (Q) {
      A = Q;
      return true;
    };
    return B;
  }
  function mO0(A) {
    var B = RI1(A);
    var Q = [B];
    while (B.sel) {
      B = RI1(B.sel);
      Q.push(B);
    }
    if (Q.length < 2) {
      return B;
    }
    return function (Z) {
      var G = Q.length;
      var Y = 0;
      for (; Y < G; Y++) {
        if (Q[Y](Z)) {
          return true;
        }
      }
    };
  }
  function LbB(A, B) {
    var Q = [];
    var Z = RI1(A);
    var G = B.getElementsByTagName(Z.qname);
    var Y = 0;
    var I;
    while (I = G[Y++]) {
      if (Z(I)) {
        Q.push(I);
      }
    }
    if (Z.sel) {
      while (Z.sel) {
        Z = RI1(Z.sel);
        G = B.getElementsByTagName(Z.qname);
        Y = 0;
        while (I = G[Y++]) {
          if (Z(I) && g$5.call(Q, I) === -1) {
            Q.push(I);
          }
        }
      }
      Q.sort(b$5);
    }
    return Q;
  }
  MbB.exports = u01 = function (A, B) {
    var Q;
    var Z;
    if (B.nodeType !== 11 && A.indexOf(" ") === -1) {
      if (A[0] === "#" && B.rooted && /^#[A-Z_][-A-Z0-9_]*$/i.test(A)) {
        if (B.doc._hasMultipleElementsWithId) {
          Q = A.substring(1);
          if (!B.doc._hasMultipleElementsWithId(Q)) {
            Z = B.doc.getElementById(Q);
            if (Z) {
              return [Z];
            } else {
              return [];
            }
          }
        }
      }
      if (A[0] === "." && /^\.\w+$/.test(A)) {
        return B.getElementsByClassName(A.substring(1));
      }
      if (/^\w+$/.test(A)) {
        return B.getElementsByTagName(A);
      }
    }
    return LbB(A, B);
  };
  u01.selectors = GJ;
  u01.operators = NbB;
  u01.combinators = OI1;
  u01.matches = function (A, B) {
    var Q = {
      sel: B
    };
    do {
      Q = RI1(Q.sel);
      if (Q(A)) {
        return true;
      }
    } while (Q.sel);
    return false;
  };
}