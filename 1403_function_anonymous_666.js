(w88, fGA) => {
  function U89(A) {
    let B = {
      literal: "true false null"
    };
    let Q = [A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE];
    let Z = [A.QUOTE_STRING_MODE, A.C_NUMBER_MODE];
    let G = {
      end: ",",
      endsWithParent: true,
      excludeEnd: true,
      contains: Z,
      keywords: B
    };
    let Y = {
      begin: /\{/,
      end: /\}/,
      contains: [{
        className: "attr",
        begin: /"/,
        end: /"/,
        contains: [A.BACKSLASH_ESCAPE],
        illegal: "\\n"
      }, A.inherit(G, {
        begin: /:/
      })].concat(Q),
      illegal: "\\S"
    };
    let I = {
      begin: "\\[",
      end: "\\]",
      contains: [A.inherit(G)],
      illegal: "\\S"
    };
    Z.push(Y, I);
    Q.forEach(function (W) {
      Z.push(W);
    });
    return {
      name: "JSON",
      contains: Z,
      keywords: B,
      illegal: "\\S"
    };
  }
  fGA.exports = U89;
}