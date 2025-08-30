(v58, WZA) => {
  function B59(A) {
    let B = {
      className: "string",
      variants: [A.inherit(A.QUOTE_STRING_MODE, {
        begin: "((u8?|U)|L)?\""
      }), {
        begin: "(u8?|U)?R\"",
        end: "\"",
        contains: [A.BACKSLASH_ESCAPE]
      }, {
        begin: "'\\\\?.",
        end: "'",
        illegal: "."
      }]
    };
    let Q = {
      className: "number",
      variants: [{
        begin: "\\b(\\d+(\\.\\d*)?|\\.\\d+)(u|U|l|L|ul|UL|f|F)"
      }, {
        begin: A.C_NUMBER_RE
      }],
      relevance: 0
    };
    let Z = {
      className: "meta",
      begin: "#",
      end: "$",
      keywords: {
        "meta-keyword": "if else elif endif define undef ifdef ifndef"
      },
      contains: [{
        begin: /\\\n/,
        relevance: 0
      }, {
        beginKeywords: "include",
        end: "$",
        keywords: {
          "meta-keyword": "include"
        },
        contains: [A.inherit(B, {
          className: "meta-string"
        }), {
          className: "meta-string",
          begin: "<",
          end: ">",
          illegal: "\\n"
        }]
      }, B, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE]
    };
    let G = {
      className: "variable",
      begin: /&[a-z\d_]*\b/
    };
    let Y = {
      className: "meta-keyword",
      begin: "/[a-z][a-z\\d-]*/"
    };
    let I = {
      className: "symbol",
      begin: "^\\s*[a-zA-Z_][a-zA-Z\\d_]*:"
    };
    let W = {
      className: "params",
      begin: "<",
      end: ">",
      contains: [Q, G]
    };
    let J = {
      className: "class",
      begin: /[a-zA-Z_][a-zA-Z\d_@]*\s\{/,
      end: /[{;=]/,
      returnBegin: true,
      excludeEnd: true
    };
    return {
      name: "Device Tree",
      keywords: "",
      contains: [{
        className: "class",
        begin: "/\\s*\\{",
        end: /\};/,
        relevance: 10,
        contains: [G, Y, I, J, W, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, Q, B]
      }, G, Y, I, J, W, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, Q, B, Z, {
        begin: A.IDENT_RE + "::",
        keywords: ""
      }]
    };
  }
  WZA.exports = B59;
}