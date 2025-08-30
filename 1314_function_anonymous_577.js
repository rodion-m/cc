(g68, J7A) => {
  function $49(A) {
    if (!A) {
      return null;
    }
    if (typeof A === "string") {
      return A;
    }
    return A.source;
  }
  function w49(...A) {
    return A.map(Q => $49(Q)).join("");
  }
  function q49(A) {
    let B = {
      ruleDeclaration: /^[a-zA-Z][a-zA-Z0-9-]*/,
      unexpectedChars: /[!@#$^&',?+~`|:]/
    };
    let Q = ["ALPHA", "BIT", "CHAR", "CR", "CRLF", "CTL", "DIGIT", "DQUOTE", "HEXDIG", "HTAB", "LF", "LWSP", "OCTET", "SP", "VCHAR", "WSP"];
    let Z = A.COMMENT(/;/, /$/);
    let G = {
      className: "symbol",
      begin: /%b[0-1]+(-[0-1]+|(\.[0-1]+)+){0,1}/
    };
    let Y = {
      className: "symbol",
      begin: /%d[0-9]+(-[0-9]+|(\.[0-9]+)+){0,1}/
    };
    let I = {
      className: "symbol",
      begin: /%x[0-9A-F]+(-[0-9A-F]+|(\.[0-9A-F]+)+){0,1}/
    };
    let W = {
      className: "symbol",
      begin: /%[si]/
    };
    let J = {
      className: "attribute",
      begin: w49(B.ruleDeclaration, /(?=\s*=)/)
    };
    return {
      name: "Augmented Backus-Naur Form",
      illegal: B.unexpectedChars,
      keywords: Q,
      contains: [J, Z, G, Y, I, W, A.QUOTE_STRING_MODE, A.NUMBER_MODE]
    };
  }
  J7A.exports = q49;
}