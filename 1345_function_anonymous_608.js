(C58, L3A) => {
  var C69 = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends"];
  var U69 = ["true", "false", "null", "undefined", "NaN", "Infinity"];
  var E69 = ["Intl", "DataView", "Number", "Math", "Date", "String", "RegExp", "Object", "Function", "Boolean", "Error", "Symbol", "Set", "Map", "WeakSet", "WeakMap", "Proxy", "Reflect", "JSON", "Promise", "Float64Array", "Int16Array", "Int32Array", "Int8Array", "Uint16Array", "Uint32Array", "Float32Array", "Array", "Uint8Array", "Uint8ClampedArray", "ArrayBuffer", "BigInt64Array", "BigUint64Array", "BigInt"];
  var $69 = ["EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"];
  var w69 = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"];
  var q69 = ["arguments", "this", "super", "console", "window", "document", "localStorage", "module", "global"];
  var N69 = [].concat(w69, q69, E69, $69);
  function L69(A) {
    let B = ["npm", "print"];
    let Q = ["yes", "no", "on", "off"];
    let Z = ["then", "unless", "until", "loop", "by", "when", "and", "or", "is", "isnt", "not"];
    let G = ["var", "const", "let", "function", "static"];
    let Y = H => z => !H.includes(z);
    let I = {
      keyword: C69.concat(Z).filter(Y(G)),
      literal: U69.concat(Q),
      built_in: N69.concat(B)
    };
    let W = "[A-Za-z$_][0-9A-Za-z$_]*";
    let J = {
      className: "subst",
      begin: /#\{/,
      end: /\}/,
      keywords: I
    };
    let X = [A.BINARY_NUMBER_MODE, A.inherit(A.C_NUMBER_MODE, {
      starts: {
        end: "(\\s*/)?",
        relevance: 0
      }
    }), {
      className: "string",
      variants: [{
        begin: /'''/,
        end: /'''/,
        contains: [A.BACKSLASH_ESCAPE]
      }, {
        begin: /'/,
        end: /'/,
        contains: [A.BACKSLASH_ESCAPE]
      }, {
        begin: /"""/,
        end: /"""/,
        contains: [A.BACKSLASH_ESCAPE, J]
      }, {
        begin: /"/,
        end: /"/,
        contains: [A.BACKSLASH_ESCAPE, J]
      }]
    }, {
      className: "regexp",
      variants: [{
        begin: "///",
        end: "///",
        contains: [J, A.HASH_COMMENT_MODE]
      }, {
        begin: "//[gim]{0,3}(?=\\W)",
        relevance: 0
      }, {
        begin: /\/(?![ *]).*?(?![\\]).\/[gim]{0,3}(?=\W)/
      }]
    }, {
      begin: "@[A-Za-z$_][0-9A-Za-z$_]*"
    }, {
      subLanguage: "javascript",
      excludeBegin: true,
      excludeEnd: true,
      variants: [{
        begin: "```",
        end: "```"
      }, {
        begin: "`",
        end: "`"
      }]
    }];
    J.contains = X;
    let F = A.inherit(A.TITLE_MODE, {
      begin: "[A-Za-z$_][0-9A-Za-z$_]*"
    });
    let V = "(\\(.*\\)\\s*)?\\B[-=]>";
    let K = {
      className: "params",
      begin: "\\([^\\(]",
      returnBegin: true,
      contains: [{
        begin: /\(/,
        end: /\)/,
        keywords: I,
        contains: ["self"].concat(X)
      }]
    };
    return {
      name: "CoffeeScript",
      aliases: ["coffee", "cson", "iced"],
      keywords: I,
      illegal: /\/\*/,
      contains: X.concat([A.COMMENT("###", "###"), A.HASH_COMMENT_MODE, {
        className: "function",
        begin: "^\\s*[A-Za-z$_][0-9A-Za-z$_]*\\s*=\\s*" + V,
        end: "[-=]>",
        returnBegin: true,
        contains: [F, K]
      }, {
        begin: /[:\(,=]\s*/,
        relevance: 0,
        contains: [{
          className: "function",
          begin: V,
          end: "[-=]>",
          returnBegin: true,
          contains: [K]
        }]
      }, {
        className: "class",
        beginKeywords: "class",
        end: "$",
        illegal: /[:="\[\]]/,
        contains: [{
          beginKeywords: "extends",
          endsWithParent: true,
          illegal: /[:="\[\]]/,
          contains: [F]
        }, F]
      }, {
        begin: "[A-Za-z$_][0-9A-Za-z$_]*:",
        end: ":",
        returnBegin: true,
        returnEnd: true,
        relevance: 0
      }])
    };
  }
  L3A.exports = L69;
}