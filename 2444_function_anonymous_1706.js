cx6 => {
  var Ox6 = uk1().FilterCSS;
  var Rx6 = uk1().getDefaultWhiteList;
  var ck1 = mk1();
  function fBB() {
    return {
      a: ["target", "href", "title"],
      abbr: ["title"],
      address: [],
      area: ["shape", "coords", "href", "alt"],
      article: [],
      aside: [],
      audio: ["autoplay", "controls", "crossorigin", "loop", "muted", "preload", "src"],
      b: [],
      bdi: ["dir"],
      bdo: ["dir"],
      big: [],
      blockquote: ["cite"],
      br: [],
      caption: [],
      center: [],
      cite: [],
      code: [],
      col: ["align", "valign", "span", "width"],
      colgroup: ["align", "valign", "span", "width"],
      dd: [],
      del: ["datetime"],
      details: ["open"],
      div: [],
      dl: [],
      dt: [],
      em: [],
      figcaption: [],
      figure: [],
      font: ["color", "size", "face"],
      footer: [],
      h1: [],
      h2: [],
      h3: [],
      h4: [],
      h5: [],
      h6: [],
      header: [],
      hr: [],
      i: [],
      img: ["src", "alt", "title", "width", "height", "loading"],
      ins: ["datetime"],
      kbd: [],
      li: [],
      mark: [],
      nav: [],
      ol: [],
      p: [],
      pre: [],
      s: [],
      section: [],
      small: [],
      span: [],
      sub: [],
      summary: [],
      sup: [],
      strong: [],
      strike: [],
      table: ["width", "border", "align", "valign"],
      tbody: ["align", "valign"],
      td: ["width", "rowspan", "colspan", "align", "valign"],
      tfoot: ["align", "valign"],
      th: ["width", "rowspan", "colspan", "align", "valign"],
      thead: ["align", "valign"],
      tr: ["rowspan", "align", "valign"],
      tt: [],
      u: [],
      ul: [],
      video: ["autoplay", "controls", "crossorigin", "loop", "muted", "playsinline", "poster", "preload", "src", "height", "width"]
    };
  }
  var hBB = new Ox6();
  function Tx6(A, B, Q) {}
  function Px6(A, B, Q) {}
  function Sx6(A, B, Q) {}
  function jx6(A, B, Q) {}
  function gBB(A) {
    return A.replace(kx6, "&lt;").replace(_x6, "&gt;");
  }
  function yx6(A, B, Q, Z) {
    Q = pBB(Q);
    if (B === "href" || B === "src") {
      Q = ck1.trim(Q);
      if (Q === "#") {
        return "#";
      }
      if (Q.substr(0, 7) !== "http://" && Q.substr(0, 8) !== "https://" && Q.substr(0, 7) !== "mailto:" && Q.substr(0, 4) !== "tel:" && Q.substr(0, 11) !== "data:image/" && Q.substr(0, 6) !== "ftp://" && Q.substr(0, 2) !== "./" && Q.substr(0, 3) !== "../" && Q[0] !== "#" && Q[0] !== "/") {
        return "";
      }
    } else if (B === "background") {
      dk1.lastIndex = 0;
      if (dk1.test(Q)) {
        return "";
      }
    } else if (B === "style") {
      vBB.lastIndex = 0;
      if (vBB.test(Q)) {
        return "";
      }
      bBB.lastIndex = 0;
      if (bBB.test(Q)) {
        dk1.lastIndex = 0;
        if (dk1.test(Q)) {
          return "";
        }
      }
      if (Z !== false) {
        Z = Z || hBB;
        Q = Z.process(Q);
      }
    }
    Q = iBB(Q);
    return Q;
  }
  var kx6 = /</g;
  var _x6 = />/g;
  var xx6 = /"/g;
  var vx6 = /&quot;/g;
  var bx6 = /&#([a-zA-Z0-9]*);?/gim;
  var fx6 = /&colon;?/gim;
  var hx6 = /&newline;?/gim;
  var dk1 = /((j\s*a\s*v\s*a|v\s*b|l\s*i\s*v\s*e)\s*s\s*c\s*r\s*i\s*p\s*t\s*|m\s*o\s*c\s*h\s*a):/gi;
  var vBB = /e\s*x\s*p\s*r\s*e\s*s\s*s\s*i\s*o\s*n\s*\(.*/gi;
  var bBB = /u\s*r\s*l\s*\(.*/gi;
  function uBB(A) {
    return A.replace(xx6, "&quot;");
  }
  function mBB(A) {
    return A.replace(vx6, "\"");
  }
  function dBB(A) {
    return A.replace(bx6, function B(Q, Z) {
      if (Z[0] === "x" || Z[0] === "X") {
        return String.fromCharCode(parseInt(Z.substr(1), 16));
      } else {
        return String.fromCharCode(parseInt(Z, 10));
      }
    });
  }
  function cBB(A) {
    return A.replace(fx6, ":").replace(hx6, " ");
  }
  function lBB(A) {
    var B = "";
    for (var Q = 0, Z = A.length; Q < Z; Q++) {
      B += A.charCodeAt(Q) < 32 ? " " : A.charAt(Q);
    }
    return ck1.trim(B);
  }
  function pBB(A) {
    A = mBB(A);
    A = dBB(A);
    A = cBB(A);
    A = lBB(A);
    return A;
  }
  function iBB(A) {
    A = uBB(A);
    A = gBB(A);
    return A;
  }
  function gx6() {
    return "";
  }
  function ux6(A, B) {
    if (typeof B !== "function") {
      B = function () {};
    }
    var Q = !Array.isArray(A);
    function Z(I) {
      if (Q) {
        return true;
      }
      return ck1.indexOf(A, I) !== -1;
    }
    var G = [];
    var Y = false;
    return {
      onIgnoreTag: function (I, W, J) {
        if (Z(I)) {
          if (J.isClosing) {
            var X = "[/removed]";
            var F = J.position + X.length;
            G.push([Y !== false ? Y : J.position, F]);
            Y = false;
            return X;
          } else {
            if (!Y) {
              Y = J.position;
            }
            return "[removed]";
          }
        } else {
          return B(I, W, J);
        }
      },
      remove: function (I) {
        var W = "";
        var J = 0;
        ck1.forEach(G, function (X) {
          W += I.slice(J, X[0]);
          J = X[1];
        });
        W += I.slice(J);
        return W;
      }
    };
  }
  function mx6(A) {
    var B = "";
    var Q = 0;
    while (Q < A.length) {
      var Z = A.indexOf("<!--", Q);
      if (Z === -1) {
        B += A.slice(Q);
        break;
      }
      B += A.slice(Q, Z);
      var G = A.indexOf("-->", Z);
      if (G === -1) {
        break;
      }
      Q = G + 3;
    }
    return B;
  }
  function dx6(A) {
    var B = A.split("");
    B = B.filter(function (Q) {
      var Z = Q.charCodeAt(0);
      if (Z === 127) {
        return false;
      }
      if (Z <= 31) {
        if (Z === 10 || Z === 13) {
          return true;
        }
        return false;
      }
      return true;
    });
    return B.join("");
  }
  cx6.whiteList = fBB();
  cx6.getDefaultWhiteList = fBB;
  cx6.onTag = Tx6;
  cx6.onIgnoreTag = Px6;
  cx6.onTagAttr = Sx6;
  cx6.onIgnoreTagAttr = jx6;
  cx6.safeAttrValue = yx6;
  cx6.escapeHtml = gBB;
  cx6.escapeQuote = uBB;
  cx6.unescapeQuote = mBB;
  cx6.escapeHtmlEntities = dBB;
  cx6.escapeDangerHtml5Entities = cBB;
  cx6.clearNonPrintableCharacter = lBB;
  cx6.friendlyAttrValue = pBB;
  cx6.escapeAttrValue = iBB;
  cx6.onIgnoreTagStripAll = gx6;
  cx6.StripTagBody = ux6;
  cx6.stripCommentTag = mx6;
  cx6.stripBlankChar = dx6;
  cx6.attributeWrapSign = "\"";
  cx6.cssFilter = hBB;
  cx6.getDefaultCSSWhiteList = Rx6;
}