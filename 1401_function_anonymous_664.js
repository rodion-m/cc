(E88, _GA) => {
  var W89 = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends"];
  var J89 = ["true", "false", "null", "undefined", "NaN", "Infinity"];
  var X89 = ["Intl", "DataView", "Number", "Math", "Date", "String", "RegExp", "Object", "Function", "Boolean", "Error", "Symbol", "Set", "Map", "WeakSet", "WeakMap", "Proxy", "Reflect", "JSON", "Promise", "Float64Array", "Int16Array", "Int32Array", "Int8Array", "Uint16Array", "Uint32Array", "Float32Array", "Array", "Uint8Array", "Uint8ClampedArray", "ArrayBuffer", "BigInt64Array", "BigUint64Array", "BigInt"];
  var F89 = ["EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"];
  var V89 = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"];
  var K89 = ["arguments", "this", "super", "console", "window", "document", "localStorage", "module", "global"];
  var H89 = [].concat(V89, K89, X89, F89);
  function z89(A) {
    if (!A) {
      return null;
    }
    if (typeof A === "string") {
      return A;
    }
    return A.source;
  }
  function kGA(A) {
    return $r1("(?=", A, ")");
  }
  function $r1(...A) {
    return A.map(Q => z89(Q)).join("");
  }
  function D89(A) {
    let B = (T, {
      after: M
    }) => {
      let P = "</" + T[0].slice(1);
      return T.input.indexOf(P, M) !== -1;
    };
    let Q = "[A-Za-z$_][0-9A-Za-z$_]*";
    let Z = {
      begin: "<>",
      end: "</>"
    };
    let G = {
      begin: /<[A-Za-z0-9\\._:-]+/,
      end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
      isTrulyOpeningTag: (T, M) => {
        let P = T[0].length + T.index;
        let _ = T.input[P];
        if (_ === "<") {
          M.ignoreMatch();
          return;
        }
        if (_ === ">") {
          if (!B(T, {
            after: P
          })) {
            M.ignoreMatch();
          }
        }
      }
    };
    let Y = {
      $pattern: "[A-Za-z$_][0-9A-Za-z$_]*",
      keyword: W89,
      literal: J89,
      built_in: H89
    };
    let I = "[0-9](_?[0-9])*";
    let W = "\\.([0-9](_?[0-9])*)";
    let J = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*";
    let X = {
      className: "number",
      variants: [{
        begin: "(\\b(0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*)((\\.([0-9](_?[0-9])*))|\\.)?|(\\.([0-9](_?[0-9])*)))[eE][+-]?([0-9](_?[0-9])*)\\b"
      }, {
        begin: "\\b(0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*)\\b((\\.([0-9](_?[0-9])*))\\b|\\.)?|(\\.([0-9](_?[0-9])*))\\b"
      }, {
        begin: "\\b(0|[1-9](_?[0-9])*)n\\b"
      }, {
        begin: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
      }, {
        begin: "\\b0[bB][0-1](_?[0-1])*n?\\b"
      }, {
        begin: "\\b0[oO][0-7](_?[0-7])*n?\\b"
      }, {
        begin: "\\b0[0-7]+n?\\b"
      }],
      relevance: 0
    };
    let F = {
      className: "subst",
      begin: "\\$\\{",
      end: "\\}",
      keywords: Y,
      contains: []
    };
    let V = {
      begin: "html`",
      end: "",
      starts: {
        end: "`",
        returnEnd: false,
        contains: [A.BACKSLASH_ESCAPE, F],
        subLanguage: "xml"
      }
    };
    let K = {
      begin: "css`",
      end: "",
      starts: {
        end: "`",
        returnEnd: false,
        contains: [A.BACKSLASH_ESCAPE, F],
        subLanguage: "css"
      }
    };
    let H = {
      className: "string",
      begin: "`",
      end: "`",
      contains: [A.BACKSLASH_ESCAPE, F]
    };
    let D = {
      className: "comment",
      variants: [A.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
        relevance: 0,
        contains: [{
          className: "doctag",
          begin: "@[A-Za-z]+",
          contains: [{
            className: "type",
            begin: "\\{",
            end: "\\}",
            relevance: 0
          }, {
            className: "variable",
            begin: "[A-Za-z$_][0-9A-Za-z$_]*(?=\\s*(-)|$)",
            endsParent: true,
            relevance: 0
          }, {
            begin: /(?=[^\n])\s/,
            relevance: 0
          }]
        }]
      }), A.C_BLOCK_COMMENT_MODE, A.C_LINE_COMMENT_MODE]
    };
    let C = [A.APOS_STRING_MODE, A.QUOTE_STRING_MODE, V, K, H, X, A.REGEXP_MODE];
    F.contains = C.concat({
      begin: /\{/,
      end: /\}/,
      keywords: Y,
      contains: ["self"].concat(C)
    });
    let w = [].concat(D, F.contains);
    let L = w.concat([{
      begin: /\(/,
      end: /\)/,
      keywords: Y,
      contains: ["self"].concat(w)
    }]);
    let N = {
      className: "params",
      begin: /\(/,
      end: /\)/,
      excludeBegin: true,
      excludeEnd: true,
      keywords: Y,
      contains: L
    };
    return {
      name: "Javascript",
      aliases: ["js", "jsx", "mjs", "cjs"],
      keywords: Y,
      exports: {
        PARAMS_CONTAINS: L
      },
      illegal: /#(?![$_A-z])/,
      contains: [A.SHEBANG({
        label: "shebang",
        binary: "node",
        relevance: 5
      }), {
        label: "use_strict",
        className: "meta",
        relevance: 10,
        begin: /^\s*['"]use (strict|asm)['"]/
      }, A.APOS_STRING_MODE, A.QUOTE_STRING_MODE, V, K, H, D, X, {
        begin: $r1(/[{,\n]\s*/, kGA($r1(/(((\/\/.*$)|(\/\*(\*[^/]|[^*])*\*\/))\s*)*/, "[A-Za-z$_][0-9A-Za-z$_]*\\s*:"))),
        relevance: 0,
        contains: [{
          className: "attr",
          begin: "[A-Za-z$_][0-9A-Za-z$_]*" + kGA("\\s*:"),
          relevance: 0
        }]
      }, {
        begin: "(" + A.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
        keywords: "return throw case",
        contains: [D, A.REGEXP_MODE, {
          className: "function",
          begin: "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + A.UNDERSCORE_IDENT_RE + ")\\s*=>",
          returnBegin: true,
          end: "\\s*=>",
          contains: [{
            className: "params",
            variants: [{
              begin: A.UNDERSCORE_IDENT_RE,
              relevance: 0
            }, {
              className: null,
              begin: /\(\s*\)/,
              skip: true
            }, {
              begin: /\(/,
              end: /\)/,
              excludeBegin: true,
              excludeEnd: true,
              keywords: Y,
              contains: L
            }]
          }]
        }, {
          begin: /,/,
          relevance: 0
        }, {
          className: "",
          begin: /\s/,
          end: /\s*/,
          skip: true
        }, {
          variants: [{
            begin: Z.begin,
            end: Z.end
          }, {
            begin: G.begin,
            "on:begin": G.isTrulyOpeningTag,
            end: G.end
          }],
          subLanguage: "xml",
          contains: [{
            begin: G.begin,
            end: G.end,
            skip: true,
            contains: ["self"]
          }]
        }],
        relevance: 0
      }, {
        className: "function",
        beginKeywords: "function",
        end: /[{;]/,
        excludeEnd: true,
        keywords: Y,
        contains: ["self", A.inherit(A.TITLE_MODE, {
          begin: "[A-Za-z$_][0-9A-Za-z$_]*"
        }), N],
        illegal: /%/
      }, {
        beginKeywords: "while if switch catch for"
      }, {
        className: "function",
        begin: A.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
        returnBegin: true,
        contains: [N, A.inherit(A.TITLE_MODE, {
          begin: "[A-Za-z$_][0-9A-Za-z$_]*"
        })]
      }, {
        variants: [{
          begin: "\\.[A-Za-z$_][0-9A-Za-z$_]*"
        }, {
          begin: "\\$[A-Za-z$_][0-9A-Za-z$_]*"
        }],
        relevance: 0
      }, {
        className: "class",
        beginKeywords: "class",
        end: /[{;=]/,
        excludeEnd: true,
        illegal: /[:"[\]]/,
        contains: [{
          beginKeywords: "extends"
        }, A.UNDERSCORE_TITLE_MODE]
      }, {
        begin: /\b(?=constructor)/,
        end: /[{;]/,
        excludeEnd: true,
        contains: [A.inherit(A.TITLE_MODE, {
          begin: "[A-Za-z$_][0-9A-Za-z$_]*"
        }), "self", N]
      }, {
        begin: "(get|set)\\s+(?=[A-Za-z$_][0-9A-Za-z$_]*\\()",
        end: /\{/,
        keywords: "get set",
        contains: [A.inherit(A.TITLE_MODE, {
          begin: "[A-Za-z$_][0-9A-Za-z$_]*"
        }), {
          begin: /\(\)/
        }, N]
      }, {
        begin: /\$[(.]/
      }]
    };
  }
  _GA.exports = D89;
}