(L88, cGA) => {
  var zi = "[0-9](_*[0-9])*";
  var Wz1 = `\\.(${zi})`;
  var Jz1 = "[0-9a-fA-F](_*[0-9a-fA-F])*";
  var w89 = {
    className: "number",
    variants: [{
      begin: `(\\b(${zi})((${Wz1})|\\.)?|(${Wz1}))[eE][+-]?(${zi})[fFdD]?\\b`
    }, {
      begin: `\\b(${zi})((${Wz1})[fFdD]?\\b|\\.([fFdD]\\b)?)`
    }, {
      begin: `(${Wz1})[fFdD]?\\b`
    }, {
      begin: `\\b(${zi})[fFdD]\\b`
    }, {
      begin: `\\b0[xX]((${Jz1})\\.?|(${Jz1})?\\.(${Jz1}))[pP][+-]?(${zi})[fFdD]?\\b`
    }, {
      begin: "\\b(0|[1-9](_*[0-9])*)[lL]?\\b"
    }, {
      begin: `\\b0[xX](${Jz1})[lL]?\\b`
    }, {
      begin: "\\b0(_*[0-7])*[lL]?\\b"
    }, {
      begin: "\\b0[bB][01](_*[01])*[lL]?\\b"
    }],
    relevance: 0
  };
  function q89(A) {
    let B = {
      keyword: "abstract as val var vararg get set class object open private protected public noinline crossinline dynamic final enum if else do while for when throw try catch finally import package is in fun override companion reified inline lateinit init interface annotation data sealed internal infix operator out by constructor super tailrec where const inner suspend typealias external expect actual",
      built_in: "Byte Short Char Int Long Boolean Float Double Void Unit Nothing",
      literal: "true false null"
    };
    let Q = {
      className: "keyword",
      begin: /\b(break|continue|return|this)\b/,
      starts: {
        contains: [{
          className: "symbol",
          begin: /@\w+/
        }]
      }
    };
    let Z = {
      className: "symbol",
      begin: A.UNDERSCORE_IDENT_RE + "@"
    };
    let G = {
      className: "subst",
      begin: /\$\{/,
      end: /\}/,
      contains: [A.C_NUMBER_MODE]
    };
    let Y = {
      className: "variable",
      begin: "\\$" + A.UNDERSCORE_IDENT_RE
    };
    let I = {
      className: "string",
      variants: [{
        begin: "\"\"\"",
        end: "\"\"\"(?=[^\"])",
        contains: [Y, G]
      }, {
        begin: "'",
        end: "'",
        illegal: /\n/,
        contains: [A.BACKSLASH_ESCAPE]
      }, {
        begin: "\"",
        end: "\"",
        illegal: /\n/,
        contains: [A.BACKSLASH_ESCAPE, Y, G]
      }]
    };
    G.contains.push(I);
    let W = {
      className: "meta",
      begin: "@(?:file|property|field|get|set|receiver|param|setparam|delegate)\\s*:(?:\\s*" + A.UNDERSCORE_IDENT_RE + ")?"
    };
    let J = {
      className: "meta",
      begin: "@" + A.UNDERSCORE_IDENT_RE,
      contains: [{
        begin: /\(/,
        end: /\)/,
        contains: [A.inherit(I, {
          className: "meta-string"
        })]
      }]
    };
    let X = w89;
    let F = A.COMMENT("/\\*", "\\*/", {
      contains: [A.C_BLOCK_COMMENT_MODE]
    });
    let V = {
      variants: [{
        className: "type",
        begin: A.UNDERSCORE_IDENT_RE
      }, {
        begin: /\(/,
        end: /\)/,
        contains: []
      }]
    };
    let K = V;
    K.variants[1].contains = [V];
    V.variants[1].contains = [K];
    return {
      name: "Kotlin",
      aliases: ["kt", "kts"],
      keywords: B,
      contains: [A.COMMENT("/\\*\\*", "\\*/", {
        relevance: 0,
        contains: [{
          className: "doctag",
          begin: "@[A-Za-z]+"
        }]
      }), A.C_LINE_COMMENT_MODE, F, Q, Z, W, J, {
        className: "function",
        beginKeywords: "fun",
        end: "[(]|$",
        returnBegin: true,
        excludeEnd: true,
        keywords: B,
        relevance: 5,
        contains: [{
          begin: A.UNDERSCORE_IDENT_RE + "\\s*\\(",
          returnBegin: true,
          relevance: 0,
          contains: [A.UNDERSCORE_TITLE_MODE]
        }, {
          className: "type",
          begin: /</,
          end: />/,
          keywords: "reified",
          relevance: 0
        }, {
          className: "params",
          begin: /\(/,
          end: /\)/,
          endsParent: true,
          keywords: B,
          relevance: 0,
          contains: [{
            begin: /:/,
            end: /[=,\/]/,
            endsWithParent: true,
            contains: [V, A.C_LINE_COMMENT_MODE, F],
            relevance: 0
          }, A.C_LINE_COMMENT_MODE, F, W, J, I, A.C_NUMBER_MODE]
        }, F]
      }, {
        className: "class",
        beginKeywords: "class interface trait",
        end: /[:\{(]|$/,
        excludeEnd: true,
        illegal: "extends implements",
        contains: [{
          beginKeywords: "public protected internal private constructor"
        }, A.UNDERSCORE_TITLE_MODE, {
          className: "type",
          begin: /</,
          end: />/,
          excludeBegin: true,
          excludeEnd: true,
          relevance: 0
        }, {
          className: "type",
          begin: /[,:]\s*/,
          end: /[<\(,]|$/,
          excludeBegin: true,
          returnEnd: true
        }, W, J]
      }, I, {
        className: "meta",
        begin: "^#!/usr/bin/env",
        end: "$",
        illegal: `
`
      }, X]
    };
  }
  cGA.exports = q89;
}