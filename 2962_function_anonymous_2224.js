(Kf7, shB) => {
  function kq5(A) {
    for (var B = 1; B < arguments.length; B++) {
      var Q = arguments[B];
      for (var Z in Q) {
        if (Q.hasOwnProperty(Z)) {
          A[Z] = Q[Z];
        }
      }
    }
    return A;
  }
  function bR0(A, B) {
    return Array(B + 1).join(A);
  }
  function _q5(A) {
    return A.replace(/^\n*/, "");
  }
  function xq5(A) {
    var B = A.length;
    while (B > 0 && A[B - 1] === `
`) {
      B--;
    }
    return A.substring(0, B);
  }
  var vq5 = ["ADDRESS", "ARTICLE", "ASIDE", "AUDIO", "BLOCKQUOTE", "BODY", "CANVAS", "CENTER", "DD", "DIR", "DIV", "DL", "DT", "FIELDSET", "FIGCAPTION", "FIGURE", "FOOTER", "FORM", "FRAMESET", "H1", "H2", "H3", "H4", "H5", "H6", "HEADER", "HGROUP", "HR", "HTML", "ISINDEX", "LI", "MAIN", "MENU", "NAV", "NOFRAMES", "NOSCRIPT", "OL", "OUTPUT", "P", "PRE", "SECTION", "TABLE", "TBODY", "TD", "TFOOT", "TH", "THEAD", "TR", "UL"];
  function fR0(A) {
    return hR0(A, vq5);
  }
  var mhB = ["AREA", "BASE", "BR", "COL", "COMMAND", "EMBED", "HR", "IMG", "INPUT", "KEYGEN", "LINK", "META", "PARAM", "SOURCE", "TRACK", "WBR"];
  function dhB(A) {
    return hR0(A, mhB);
  }
  function bq5(A) {
    return lhB(A, mhB);
  }
  var chB = ["A", "TABLE", "THEAD", "TBODY", "TFOOT", "TH", "TD", "IFRAME", "SCRIPT", "AUDIO", "VIDEO"];
  function fq5(A) {
    return hR0(A, chB);
  }
  function hq5(A) {
    return lhB(A, chB);
  }
  function hR0(A, B) {
    return B.indexOf(A.nodeName) >= 0;
  }
  function lhB(A, B) {
    return A.getElementsByTagName && B.some(function (Q) {
      return A.getElementsByTagName(Q).length;
    });
  }
  var MF = {
    paragraph: {
      filter: "p",
      replacement: function (A) {
        return `

${A}

`;
      }
    },
    lineBreak: {
      filter: "br",
      replacement: function (A, B, Q) {
        return `${Q.br}
`;
      }
    }
  };
  MF.heading = {
    filter: ["h1", "h2", "h3", "h4", "h5", "h6"],
    replacement: function (A, B, Q) {
      var Z = Number(B.nodeName.charAt(1));
      if (Q.headingStyle === "setext" && Z < 3) {
        var G = bR0(Z === 1 ? "=" : "-", A.length);
        return `

${A}
${G}

`;
      } else {
        return `

${bR0("#", Z)} ${A}

`;
      }
    }
  };
  MF.blockquote = {
    filter: "blockquote",
    replacement: function (A) {
      A = A.replace(/^\n+|\n+$/g, "");
      A = A.replace(/^/gm, "> ");
      return `

${A}

`;
    }
  };
  MF.list = {
    filter: ["ul", "ol"],
    replacement: function (A, B) {
      var Q = B.parentNode;
      if (Q.nodeName === "LI" && Q.lastElementChild === B) {
        return `
${A}`;
      } else {
        return `

${A}

`;
      }
    }
  };
  MF.listItem = {
    filter: "li",
    replacement: function (A, B, Q) {
      A = A.replace(/^\n+/, "").replace(/\n+$/, `
`).replace(/\n/gm, `
    `);
      var Z = Q.bulletListMarker + "   ";
      var G = B.parentNode;
      if (G.nodeName === "OL") {
        var Y = G.getAttribute("start");
        var I = Array.prototype.indexOf.call(G.children, B);
        Z = (Y ? Number(Y) + I : I + 1) + ".  ";
      }
      return Z + A + (B.nextSibling && !/\n$/.test(A) ? `
` : "");
    }
  };
  MF.indentedCodeBlock = {
    filter: function (A, B) {
      return B.codeBlockStyle === "indented" && A.nodeName === "PRE" && A.firstChild && A.firstChild.nodeName === "CODE";
    },
    replacement: function (A, B, Q) {
      return `

    ${B.firstChild.textContent.replace(/\n/g, `
    `)}

`;
    }
  };
  MF.fencedCodeBlock = {
    filter: function (A, B) {
      return B.codeBlockStyle === "fenced" && A.nodeName === "PRE" && A.firstChild && A.firstChild.nodeName === "CODE";
    },
    replacement: function (A, B, Q) {
      var Z = B.firstChild.getAttribute("class") || "";
      var G = (Z.match(/language-(\S+)/) || [null, ""])[1];
      var Y = B.firstChild.textContent;
      var I = Q.fence.charAt(0);
      var W = 3;
      var J = new RegExp("^" + I + "{3,}", "gm");
      var X;
      while (X = J.exec(Y)) {
        if (X[0].length >= W) {
          W = X[0].length + 1;
        }
      }
      var F = bR0(I, W);
      return `

${F}${G}
${Y.replace(/\n$/, "")}
${F}

`;
    }
  };
  MF.horizontalRule = {
    filter: "hr",
    replacement: function (A, B, Q) {
      return `

${Q.hr}

`;
    }
  };
  MF.inlineLink = {
    filter: function (A, B) {
      return B.linkStyle === "inlined" && A.nodeName === "A" && A.getAttribute("href");
    },
    replacement: function (A, B) {
      var Q = B.getAttribute("href");
      if (Q) {
        Q = Q.replace(/([()])/g, "\\$1");
      }
      var Z = jh1(B.getAttribute("title"));
      if (Z) {
        Z = " \"" + Z.replace(/"/g, "\\\"") + "\"";
      }
      return "[" + A + "](" + Q + Z + ")";
    }
  };
  MF.referenceLink = {
    filter: function (A, B) {
      return B.linkStyle === "referenced" && A.nodeName === "A" && A.getAttribute("href");
    },
    replacement: function (A, B, Q) {
      var Z = B.getAttribute("href");
      var G = jh1(B.getAttribute("title"));
      if (G) {
        G = " \"" + G + "\"";
      }
      var Y;
      var I;
      switch (Q.linkReferenceStyle) {
        case "collapsed":
          Y = "[" + A + "][]";
          I = "[" + A + "]: " + Z + G;
          break;
        case "shortcut":
          Y = "[" + A + "]";
          I = "[" + A + "]: " + Z + G;
          break;
        default:
          var W = this.references.length + 1;
          Y = "[" + A + "][" + W + "]";
          I = "[" + W + "]: " + Z + G;
      }
      this.references.push(I);
      return Y;
    },
    references: [],
    append: function (A) {
      var B = "";
      if (this.references.length) {
        B = `

${this.references.join(`
`)}

`;
        this.references = [];
      }
      return B;
    }
  };
  MF.emphasis = {
    filter: ["em", "i"],
    replacement: function (A, B, Q) {
      if (!A.trim()) {
        return "";
      }
      return Q.emDelimiter + A + Q.emDelimiter;
    }
  };
  MF.strong = {
    filter: ["strong", "b"],
    replacement: function (A, B, Q) {
      if (!A.trim()) {
        return "";
      }
      return Q.strongDelimiter + A + Q.strongDelimiter;
    }
  };
  MF.code = {
    filter: function (A) {
      var B = A.previousSibling || A.nextSibling;
      var Q = A.parentNode.nodeName === "PRE" && !B;
      return A.nodeName === "CODE" && !Q;
    },
    replacement: function (A) {
      if (!A) {
        return "";
      }
      A = A.replace(/\r?\n|\r/g, " ");
      var B = /^`|^ .*?[^ ].* $|`$/.test(A) ? " " : "";
      var Q = "`";
      var Z = A.match(/`+/gm) || [];
      while (Z.indexOf(Q) !== -1) {
        Q = Q + "`";
      }
      return Q + B + A + B + Q;
    }
  };
  MF.image = {
    filter: "img",
    replacement: function (A, B) {
      var Q = jh1(B.getAttribute("alt"));
      var Z = B.getAttribute("src") || "";
      var G = jh1(B.getAttribute("title"));
      var Y = G ? " \"" + G + "\"" : "";
      if (Z) {
        return "![" + Q + "](" + Z + Y + ")";
      } else {
        return "";
      }
    }
  };
  function jh1(A) {
    if (A) {
      return A.replace(/(\n+\s*)+/g, `
`);
    } else {
      return "";
    }
  }
  function phB(A) {
    this.options = A;
    this._keep = [];
    this._remove = [];
    this.blankRule = {
      replacement: A.blankReplacement
    };
    this.keepReplacement = A.keepReplacement;
    this.defaultRule = {
      replacement: A.defaultReplacement
    };
    this.array = [];
    for (var B in A.rules) {
      this.array.push(A.rules[B]);
    }
  }
  phB.prototype = {
    add: function (A, B) {
      this.array.unshift(B);
    },
    keep: function (A) {
      this._keep.unshift({
        filter: A,
        replacement: this.keepReplacement
      });
    },
    remove: function (A) {
      this._remove.unshift({
        filter: A,
        replacement: function () {
          return "";
        }
      });
    },
    forNode: function (A) {
      if (A.isBlank) {
        return this.blankRule;
      }
      var B;
      if (B = _R0(this.array, A, this.options)) {
        return B;
      }
      if (B = _R0(this._keep, A, this.options)) {
        return B;
      }
      if (B = _R0(this._remove, A, this.options)) {
        return B;
      }
      return this.defaultRule;
    },
    forEach: function (A) {
      for (var B = 0; B < this.array.length; B++) {
        A(this.array[B], B);
      }
    }
  };
  function _R0(A, B, Q) {
    for (var Z = 0; Z < A.length; Z++) {
      var G = A[Z];
      if (gq5(G, B, Q)) {
        return G;
      }
    }
    return;
  }
  function gq5(A, B, Q) {
    var Z = A.filter;
    if (typeof Z === "string") {
      if (Z === B.nodeName.toLowerCase()) {
        return true;
      }
    } else if (Array.isArray(Z)) {
      if (Z.indexOf(B.nodeName.toLowerCase()) > -1) {
        return true;
      }
    } else if (typeof Z === "function") {
      if (Z.call(A, B, Q)) {
        return true;
      }
    } else {
      throw new TypeError("`filter` needs to be a string, array, or function");
    }
  }
  function uq5(A) {
    var {
      element: B,
      isBlock: Q,
      isVoid: Z
    } = A;
    var G = A.isPre || function (V) {
      return V.nodeName === "PRE";
    };
    if (!B.firstChild || G(B)) {
      return;
    }
    var Y = null;
    var I = false;
    var W = null;
    var J = ghB(W, B, G);
    while (J !== B) {
      if (J.nodeType === 3 || J.nodeType === 4) {
        var X = J.data.replace(/[ \r\n\t]+/g, " ");
        if ((!Y || / $/.test(Y.data)) && !I && X[0] === " ") {
          X = X.substr(1);
        }
        if (!X) {
          J = xR0(J);
          continue;
        }
        J.data = X;
        Y = J;
      } else if (J.nodeType === 1) {
        if (Q(J) || J.nodeName === "BR") {
          if (Y) {
            Y.data = Y.data.replace(/ $/, "");
          }
          Y = null;
          I = false;
        } else if (Z(J) || G(J)) {
          Y = null;
          I = true;
        } else if (Y) {
          I = false;
        }
      } else {
        J = xR0(J);
        continue;
      }
      var F = ghB(W, J, G);
      W = J;
      J = F;
    }
    if (Y) {
      Y.data = Y.data.replace(/ $/, "");
      if (!Y.data) {
        xR0(Y);
      }
    }
  }
  function xR0(A) {
    var B = A.nextSibling || A.parentNode;
    A.parentNode.removeChild(A);
    return B;
  }
  function ghB(A, B, Q) {
    if (A && A.parentNode === B || Q(B)) {
      return B.nextSibling || B.parentNode;
    }
    return B.firstChild || B.nextSibling || B.parentNode;
  }
  var ihB = typeof window !== "undefined" ? window : {};
  function mq5() {
    var A = ihB.DOMParser;
    var B = false;
    try {
      if (new A().parseFromString("", "text/html")) {
        B = true;
      }
    } catch (Q) {}
    return B;
  }
  function dq5() {
    function A() {}
    {
      var B = hhB();
      A.prototype.parseFromString = function (Q) {
        return B.createDocument(Q);
      };
    }
    return A;
  }
  var cq5 = mq5() ? ihB.DOMParser : dq5();
  function lq5(A, B) {
    var Q;
    if (typeof A === "string") {
      var Z = pq5().parseFromString("<x-turndown id=\"turndown-root\">" + A + "</x-turndown>", "text/html");
      Q = Z.getElementById("turndown-root");
    } else {
      Q = A.cloneNode(true);
    }
    uq5({
      element: Q,
      isBlock: fR0,
      isVoid: dhB,
      isPre: B.preformattedCode ? iq5 : null
    });
    return Q;
  }
  var vR0;
  function pq5() {
    vR0 = vR0 || new cq5();
    return vR0;
  }
  function iq5(A) {
    return A.nodeName === "PRE" || A.nodeName === "CODE";
  }
  function nq5(A, B) {
    A.isBlock = fR0(A);
    A.isCode = A.nodeName === "CODE" || A.parentNode.isCode;
    A.isBlank = aq5(A);
    A.flankingWhitespace = sq5(A, B);
    return A;
  }
  function aq5(A) {
    return !dhB(A) && !fq5(A) && /^\s*$/i.test(A.textContent) && !bq5(A) && !hq5(A);
  }
  function sq5(A, B) {
    if (A.isBlock || B.preformattedCode && A.isCode) {
      return {
        leading: "",
        trailing: ""
      };
    }
    var Q = rq5(A.textContent);
    if (Q.leadingAscii && uhB("left", A, B)) {
      Q.leading = Q.leadingNonAscii;
    }
    if (Q.trailingAscii && uhB("right", A, B)) {
      Q.trailing = Q.trailingNonAscii;
    }
    return {
      leading: Q.leading,
      trailing: Q.trailing
    };
  }
  function rq5(A) {
    var B = A.match(/^(([ \t\r\n]*)(\s*))(?:(?=\S)[\s\S]*\S)?((\s*?)([ \t\r\n]*))$/);
    return {
      leading: B[1],
      leadingAscii: B[2],
      leadingNonAscii: B[3],
      trailing: B[4],
      trailingNonAscii: B[5],
      trailingAscii: B[6]
    };
  }
  function uhB(A, B, Q) {
    var Z;
    var G;
    var Y;
    if (A === "left") {
      Z = B.previousSibling;
      G = / $/;
    } else {
      Z = B.nextSibling;
      G = /^ /;
    }
    if (Z) {
      if (Z.nodeType === 3) {
        Y = G.test(Z.nodeValue);
      } else if (Q.preformattedCode && Z.nodeName === "CODE") {
        Y = false;
      } else if (Z.nodeType === 1 && !fR0(Z)) {
        Y = G.test(Z.textContent);
      }
    }
    return Y;
  }
  var oq5 = Array.prototype.reduce;
  var tq5 = [[/\\/g, "\\\\"], [/\*/g, "\\*"], [/^-/g, "\\-"], [/^\+ /g, "\\+ "], [/^(=+)/g, "\\$1"], [/^(#{1,6}) /g, "\\$1 "], [/`/g, "\\`"], [/^~~~/g, "\\~~~"], [/\[/g, "\\["], [/\]/g, "\\]"], [/^>/g, "\\>"], [/_/g, "\\_"], [/^(\d+)\. /g, "$1\\. "]];
  function yh1(A) {
    if (!(this instanceof yh1)) {
      return new yh1(A);
    }
    var B = {
      rules: MF,
      headingStyle: "setext",
      hr: "* * *",
      bulletListMarker: "*",
      codeBlockStyle: "indented",
      fence: "```",
      emDelimiter: "_",
      strongDelimiter: "**",
      linkStyle: "inlined",
      linkReferenceStyle: "full",
      br: "  ",
      preformattedCode: false,
      blankReplacement: function (Q, Z) {
        if (Z.isBlock) {
          return `

`;
        } else {
          return "";
        }
      },
      keepReplacement: function (Q, Z) {
        if (Z.isBlock) {
          return `

${Z.outerHTML}

`;
        } else {
          return Z.outerHTML;
        }
      },
      defaultReplacement: function (Q, Z) {
        if (Z.isBlock) {
          return `

${Q}

`;
        } else {
          return Q;
        }
      }
    };
    this.options = kq5({}, B, A);
    this.rules = new phB(this.options);
  }
  yh1.prototype = {
    turndown: function (A) {
      if (!BN5(A)) {
        throw new TypeError(A + " is not a string, or an element/document/fragment node.");
      }
      if (A === "") {
        return "";
      }
      var B = nhB.call(this, new lq5(A, this.options));
      return eq5.call(this, B);
    },
    use: function (A) {
      if (Array.isArray(A)) {
        for (var B = 0; B < A.length; B++) {
          this.use(A[B]);
        }
      } else if (typeof A === "function") {
        A(this);
      } else {
        throw new TypeError("plugin must be a Function or an Array of Functions");
      }
      return this;
    },
    addRule: function (A, B) {
      this.rules.add(A, B);
      return this;
    },
    keep: function (A) {
      this.rules.keep(A);
      return this;
    },
    remove: function (A) {
      this.rules.remove(A);
      return this;
    },
    escape: function (A) {
      return tq5.reduce(function (B, Q) {
        return B.replace(Q[0], Q[1]);
      }, A);
    }
  };
  function nhB(A) {
    var B = this;
    return oq5.call(A.childNodes, function (Q, Z) {
      Z = new nq5(Z, B.options);
      var G = "";
      if (Z.nodeType === 3) {
        G = Z.isCode ? Z.nodeValue : B.escape(Z.nodeValue);
      } else if (Z.nodeType === 1) {
        G = AN5.call(B, Z);
      }
      return ahB(Q, G);
    }, "");
  }
  function eq5(A) {
    var B = this;
    this.rules.forEach(function (Q) {
      if (typeof Q.append === "function") {
        A = ahB(A, Q.append(B.options));
      }
    });
    return A.replace(/^[\t\r\n]+/, "").replace(/[\t\r\n\s]+$/, "");
  }
  function AN5(A) {
    var B = this.rules.forNode(A);
    var Q = nhB.call(this, A);
    var Z = A.flankingWhitespace;
    if (Z.leading || Z.trailing) {
      Q = Q.trim();
    }
    return Z.leading + B.replacement(Q, A, this.options) + Z.trailing;
  }
  function ahB(A, B) {
    var Q = xq5(A);
    var Z = _q5(B);
    var G = Math.max(A.length - Q.length, B.length - Z.length);
    var Y = `

`.substring(0, G);
    return Q + Y + Z;
  }
  function BN5(A) {
    return A != null && (typeof A === "string" || A.nodeType && (A.nodeType === 1 || A.nodeType === 9 || A.nodeType === 11));
  }
  shB.exports = yh1;
}