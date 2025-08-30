(G88, AGA) => {
  function y59(A) {
    if (!A) {
      return null;
    }
    if (typeof A === "string") {
      return A;
    }
    return A.source;
  }
  function k59(A) {
    return _59("(?=", A, ")");
  }
  function _59(...A) {
    return A.map(Q => y59(Q)).join("");
  }
  function Ur1(A, B = {}) {
    B.variants = A;
    return B;
  }
  function x59(A) {
    let Q = Ur1([A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, A.COMMENT("/\\*\\*", "\\*/", {
      relevance: 0,
      contains: [{
        begin: /\w+@/,
        relevance: 0
      }, {
        className: "doctag",
        begin: "@[A-Za-z]+"
      }]
    })]);
    let Z = {
      className: "regexp",
      begin: /~?\/[^\/\n]+\//,
      contains: [A.BACKSLASH_ESCAPE]
    };
    let G = Ur1([A.BINARY_NUMBER_MODE, A.C_NUMBER_MODE]);
    let Y = Ur1([{
      begin: /"""/,
      end: /"""/
    }, {
      begin: /'''/,
      end: /'''/
    }, {
      begin: "\\$/",
      end: "/\\$",
      relevance: 10
    }, A.APOS_STRING_MODE, A.QUOTE_STRING_MODE], {
      className: "string"
    });
    return {
      name: "Groovy",
      keywords: {
        built_in: "this super",
        literal: "true false null",
        keyword: "byte short char int long boolean float double void def as in assert trait abstract static volatile transient public private protected synchronized final class interface enum if else for while switch case break default continue throw throws try catch finally implements extends new import package return instanceof"
      },
      contains: [A.SHEBANG({
        binary: "groovy",
        relevance: 10
      }), Q, Y, Z, G, {
        className: "class",
        beginKeywords: "class interface trait enum",
        end: /\{/,
        illegal: ":",
        contains: [{
          beginKeywords: "extends implements"
        }, A.UNDERSCORE_TITLE_MODE]
      }, {
        className: "meta",
        begin: "@[A-Za-z]+",
        relevance: 0
      }, {
        className: "attr",
        begin: "[A-Za-z0-9_$]+[ \t]*:",
        relevance: 0
      }, {
        begin: /\?/,
        end: /:/,
        relevance: 0,
        contains: [Q, Y, Z, G, "self"]
      }, {
        className: "symbol",
        begin: "^[ \t]*" + k59("[A-Za-z0-9_$]+:"),
        excludeBegin: true,
        end: "[A-Za-z0-9_$]+:",
        relevance: 0
      }],
      illegal: /#|<\//
    };
  }
  AGA.exports = x59;
}