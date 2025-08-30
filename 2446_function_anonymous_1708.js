(G47, rBB) => {
  var Mv6 = uk1().FilterCSS;
  var iU = aD0();
  var aBB = sD0();
  var Ov6 = aBB.parseTag;
  var Rv6 = aBB.parseAttr;
  var pk1 = mk1();
  function lk1(A) {
    return A === undefined || A === null;
  }
  function Tv6(A) {
    var B = pk1.spaceIndex(A);
    if (B === -1) {
      return {
        html: "",
        closing: A[A.length - 2] === "/"
      };
    }
    A = pk1.trim(A.slice(B + 1, -1));
    var Q = A[A.length - 1] === "/";
    if (Q) {
      A = pk1.trim(A.slice(0, -1));
    }
    return {
      html: A,
      closing: Q
    };
  }
  function Pv6(A) {
    var B = {};
    for (var Q in A) {
      B[Q] = A[Q];
    }
    return B;
  }
  function Sv6(A) {
    var B = {};
    for (var Q in A) {
      if (Array.isArray(A[Q])) {
        B[Q.toLowerCase()] = A[Q].map(function (Z) {
          return Z.toLowerCase();
        });
      } else {
        B[Q.toLowerCase()] = A[Q];
      }
    }
    return B;
  }
  function sBB(A) {
    A = Pv6(A || {});
    if (A.stripIgnoreTag) {
      if (A.onIgnoreTag) {
        console.error("Notes: cannot use these two options \"stripIgnoreTag\" and \"onIgnoreTag\" at the same time");
      }
      A.onIgnoreTag = iU.onIgnoreTagStripAll;
    }
    if (A.whiteList || A.allowList) {
      A.whiteList = Sv6(A.whiteList || A.allowList);
    } else {
      A.whiteList = iU.whiteList;
    }
    this.attributeWrapSign = A.singleQuotedAttributeValue === true ? "'" : iU.attributeWrapSign;
    A.onTag = A.onTag || iU.onTag;
    A.onTagAttr = A.onTagAttr || iU.onTagAttr;
    A.onIgnoreTag = A.onIgnoreTag || iU.onIgnoreTag;
    A.onIgnoreTagAttr = A.onIgnoreTagAttr || iU.onIgnoreTagAttr;
    A.safeAttrValue = A.safeAttrValue || iU.safeAttrValue;
    A.escapeHtml = A.escapeHtml || iU.escapeHtml;
    this.options = A;
    if (A.css === false) {
      this.cssFilter = false;
    } else {
      A.css = A.css || {};
      this.cssFilter = new Mv6(A.css);
    }
  }
  sBB.prototype.process = function (A) {
    A = A || "";
    A = A.toString();
    if (!A) {
      return "";
    }
    var B = this;
    var Q = B.options;
    var Z = Q.whiteList;
    var G = Q.onTag;
    var Y = Q.onIgnoreTag;
    var I = Q.onTagAttr;
    var W = Q.onIgnoreTagAttr;
    var J = Q.safeAttrValue;
    var X = Q.escapeHtml;
    var F = B.attributeWrapSign;
    var V = B.cssFilter;
    if (Q.stripBlankChar) {
      A = iU.stripBlankChar(A);
    }
    if (!Q.allowCommentTag) {
      A = iU.stripCommentTag(A);
    }
    var K = false;
    if (Q.stripIgnoreTagBody) {
      K = iU.StripTagBody(Q.stripIgnoreTagBody, Y);
      Y = K.onIgnoreTag;
    }
    var H = Ov6(A, function (z, D, C, w, L) {
      var N = {
        sourcePosition: z,
        position: D,
        isClosing: L,
        isWhite: Object.prototype.hasOwnProperty.call(Z, C)
      };
      var T = G(C, w, N);
      if (!lk1(T)) {
        return T;
      }
      if (N.isWhite) {
        if (N.isClosing) {
          return "</" + C + ">";
        }
        var M = Tv6(w);
        var P = Z[C];
        var _ = Rv6(M.html, function (b, j) {
          var l = pk1.indexOf(P, b) !== -1;
          var u = I(C, b, j, l);
          if (!lk1(u)) {
            return u;
          }
          if (l) {
            j = J(C, b, j, V);
            if (j) {
              return b + "=" + F + j + F;
            } else {
              return b;
            }
          } else {
            u = W(C, b, j, l);
            if (!lk1(u)) {
              return u;
            }
            return;
          }
        });
        w = "<" + C;
        if (_) {
          w += " " + _;
        }
        if (M.closing) {
          w += " /";
        }
        w += ">";
        return w;
      } else {
        T = Y(C, w, N);
        if (!lk1(T)) {
          return T;
        }
        return X(w);
      }
    }, X);
    if (K) {
      H = K.remove(H);
    }
    return H;
  };
  rBB.exports = sBB;
}