(y88, WYA) => {
  var b89 = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends"];
  var f89 = ["true", "false", "null", "undefined", "NaN", "Infinity"];
  var h89 = ["Intl", "DataView", "Number", "Math", "Date", "String", "RegExp", "Object", "Function", "Boolean", "Error", "Symbol", "Set", "Map", "WeakSet", "WeakMap", "Proxy", "Reflect", "JSON", "Promise", "Float64Array", "Int16Array", "Int32Array", "Int8Array", "Uint16Array", "Uint32Array", "Float32Array", "Array", "Uint8Array", "Uint8ClampedArray", "ArrayBuffer", "BigInt64Array", "BigUint64Array", "BigInt"];
  var g89 = ["EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"];
  var u89 = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"];
  var m89 = ["arguments", "this", "super", "console", "window", "document", "localStorage", "module", "global"];
  var d89 = [].concat(u89, m89, h89, g89);
  function c89(A) {
    let B = ["npm", "print"];
    let Q = ["yes", "no", "on", "off", "it", "that", "void"];
    let Z = ["then", "unless", "until", "loop", "of", "by", "when", "and", "or", "is", "isnt", "not", "it", "that", "otherwise", "from", "to", "til", "fallthrough", "case", "enum", "native", "list", "map", "__hasProp", "__extends", "__slice", "__bind", "__indexOf"];
    let G = {
      keyword: b89.concat(Z),
      literal: f89.concat(Q),
      built_in: d89.concat(B)
    };
    let Y = "[A-Za-z$_](?:-[0-9A-Za-z$_]|[0-9A-Za-z$_])*";
    let I = A.inherit(A.TITLE_MODE, {
      begin: "[A-Za-z$_](?:-[0-9A-Za-z$_]|[0-9A-Za-z$_])*"
    });
    let W = {
      className: "subst",
      begin: /#\{/,
      end: /\}/,
      keywords: G
    };
    let J = {
      className: "subst",
      begin: /#[A-Za-z$_]/,
      end: /(?:-[0-9A-Za-z$_]|[0-9A-Za-z$_])*/,
      keywords: G
    };
    let X = [A.BINARY_NUMBER_MODE, {
      className: "number",
      begin: "(\\b0[xX][a-fA-F0-9_]+)|(\\b\\d(\\d|_\\d)*(\\.(\\d(\\d|_\\d)*)?)?(_*[eE]([-+]\\d(_\\d|\\d)*)?)?[_a-z]*)",
      relevance: 0,
      starts: {
        end: "(\\s*/)?",
        relevance: 0
      }
    }, {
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
        contains: [A.BACKSLASH_ESCAPE, W, J]
      }, {
        begin: /"/,
        end: /"/,
        contains: [A.BACKSLASH_ESCAPE, W, J]
      }, {
        begin: /\\/,
        end: /(\s|$)/,
        excludeEnd: true
      }]
    }, {
      className: "regexp",
      variants: [{
        begin: "//",
        end: "//[gim]*",
        contains: [W, A.HASH_COMMENT_MODE]
      }, {
        begin: /\/(?![ *])(\\.|[^\\\n])*?\/[gim]*(?=\W)/
      }]
    }, {
      begin: "@[A-Za-z$_](?:-[0-9A-Za-z$_]|[0-9A-Za-z$_])*"
    }, {
      begin: "``",
      end: "``",
      excludeBegin: true,
      excludeEnd: true,
      subLanguage: "javascript"
    }];
    W.contains = X;
    let F = {
      className: "params",
      begin: "\\(",
      returnBegin: true,
      contains: [{
        begin: /\(/,
        end: /\)/,
        keywords: G,
        contains: ["self"].concat(X)
      }]
    };
    let V = {
      begin: "(#=>|=>|\\|>>|-?->|!->)"
    };
    return {
      name: "LiveScript",
      aliases: ["ls"],
      keywords: G,
      illegal: /\/\*/,
      contains: X.concat([A.COMMENT("\\/\\*", "\\*\\/"), A.HASH_COMMENT_MODE, V, {
        className: "function",
        contains: [I, F],
        returnBegin: true,
        variants: [{
          begin: "([A-Za-z$_](?:-[0-9A-Za-z$_]|[0-9A-Za-z$_])*\\s*(?:=|:=)\\s*)?(\\(.*\\)\\s*)?\\B->\\*?",
          end: "->\\*?"
        }, {
          begin: "([A-Za-z$_](?:-[0-9A-Za-z$_]|[0-9A-Za-z$_])*\\s*(?:=|:=)\\s*)?!?(\\(.*\\)\\s*)?\\B[-~]{1,2}>\\*?",
          end: "[-~]{1,2}>\\*?"
        }, {
          begin: "([A-Za-z$_](?:-[0-9A-Za-z$_]|[0-9A-Za-z$_])*\\s*(?:=|:=)\\s*)?(\\(.*\\)\\s*)?\\B!?[-~]{1,2}>\\*?",
          end: "!?[-~]{1,2}>\\*?"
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
          contains: [I]
        }, I]
      }, {
        begin: "[A-Za-z$_](?:-[0-9A-Za-z$_]|[0-9A-Za-z$_])*:",
        end: ":",
        returnBegin: true,
        returnEnd: true,
        relevance: 0
      }])
    };
  }
  WYA.exports = c89;
}