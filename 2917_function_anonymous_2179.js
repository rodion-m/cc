(Eb7, avB) => {
  avB.exports = {
    serializeOne: K$5,
    ɵescapeMatchingClosingTag: pvB,
    ɵescapeClosingCommentTag: ivB,
    ɵescapeProcessingInstructionContent: nvB
  };
  var lvB = vG();
  var Pd = lvB.NAMESPACE;
  var mvB = {
    STYLE: true,
    SCRIPT: true,
    XMP: true,
    IFRAME: true,
    NOEMBED: true,
    NOFRAMES: true,
    PLAINTEXT: true
  };
  var I$5 = {
    area: true,
    base: true,
    basefont: true,
    bgsound: true,
    br: true,
    col: true,
    embed: true,
    frame: true,
    hr: true,
    img: true,
    input: true,
    keygen: true,
    link: true,
    meta: true,
    param: true,
    source: true,
    track: true,
    wbr: true
  };
  var W$5 = {};
  var dvB = /[&<>\u00A0]/g;
  var cvB = /[&"<>\u00A0]/g;
  function J$5(A) {
    if (!dvB.test(A)) {
      return A;
    }
    return A.replace(dvB, B => {
      switch (B) {
        case "&":
          return "&amp;";
        case "<":
          return "&lt;";
        case ">":
          return "&gt;";
        case "\xA0":
          return "&nbsp;";
      }
    });
  }
  function X$5(A) {
    if (!cvB.test(A)) {
      return A;
    }
    return A.replace(cvB, B => {
      switch (B) {
        case "<":
          return "&lt;";
        case ">":
          return "&gt;";
        case "&":
          return "&amp;";
        case "\"":
          return "&quot;";
        case "\xA0":
          return "&nbsp;";
      }
    });
  }
  function F$5(A) {
    var B = A.namespaceURI;
    if (!B) {
      return A.localName;
    }
    if (B === Pd.XML) {
      return "xml:" + A.localName;
    }
    if (B === Pd.XLINK) {
      return "xlink:" + A.localName;
    }
    if (B === Pd.XMLNS) {
      if (A.localName === "xmlns") {
        return "xmlns";
      } else {
        return "xmlns:" + A.localName;
      }
    }
    return A.name;
  }
  function pvB(A, B) {
    let Q = "</" + B;
    if (!A.toLowerCase().includes(Q)) {
      return A;
    }
    let Z = [...A];
    let G = A.matchAll(new RegExp(Q, "ig"));
    for (let Y of G) {
      Z[Y.index] = "&lt;";
    }
    return Z.join("");
  }
  var V$5 = /--!?>/;
  function ivB(A) {
    if (!V$5.test(A)) {
      return A;
    }
    return A.replace(/(--\!?)>/g, "$1&gt;");
  }
  function nvB(A) {
    if (A.includes(">")) {
      return A.replaceAll(">", "&gt;");
    } else {
      return A;
    }
  }
  function K$5(A, B) {
    var Q = "";
    switch (A.nodeType) {
      case 1:
        var Z = A.namespaceURI;
        var G = Z === Pd.HTML;
        var Y = G || Z === Pd.SVG || Z === Pd.MATHML ? A.localName : A.tagName;
        Q += "<" + Y;
        for (var I = 0, W = A._numattrs; I < W; I++) {
          var J = A._attr(I);
          Q += " " + F$5(J);
          if (J.value !== undefined) {
            Q += "=\"" + X$5(J.value) + "\"";
          }
        }
        Q += ">";
        if (!G || !I$5[Y]) {
          var X = A.serialize();
          if (mvB[Y.toUpperCase()]) {
            X = pvB(X, Y);
          }
          if (G && W$5[Y] && X.charAt(0) === `
`) {
            Q += `
`;
          }
          Q += X;
          Q += "</" + Y + ">";
        }
        break;
      case 3:
      case 4:
        var F;
        if (B.nodeType === 1 && B.namespaceURI === Pd.HTML) {
          F = B.tagName;
        } else {
          F = "";
        }
        if (mvB[F] || F === "NOSCRIPT" && B.ownerDocument._scripting_enabled) {
          Q += A.data;
        } else {
          Q += J$5(A.data);
        }
        break;
      case 8:
        Q += "<!--" + ivB(A.data) + "-->";
        break;
      case 7:
        let V = nvB(A.data);
        Q += "<?" + A.target + " " + V + "?>";
        break;
      case 10:
        Q += "<!DOCTYPE " + A.name;
        Q += ">";
        break;
      default:
        lvB.InvalidStateError();
    }
    return Q;
  }
}