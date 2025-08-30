(E78, uIA) => {
  function k79(A) {
    if (!A) {
      return null;
    }
    if (typeof A === "string") {
      return A;
    }
    return A.source;
  }
  function _79(A) {
    return x79("(?=", A, ")");
  }
  function x79(...A) {
    return A.map(Q => k79(Q)).join("");
  }
  function v79(A) {
    let Y = {
      $pattern: /[A-Za-z]\w+|__\w+__/,
      keyword: ["and", "as", "assert", "async", "await", "break", "class", "continue", "def", "del", "elif", "else", "except", "finally", "for", "from", "global", "if", "import", "in", "is", "lambda", "nonlocal|10", "not", "or", "pass", "raise", "return", "try", "while", "with", "yield"],
      built_in: ["__import__", "abs", "all", "any", "ascii", "bin", "bool", "breakpoint", "bytearray", "bytes", "callable", "chr", "classmethod", "compile", "complex", "delattr", "dict", "dir", "divmod", "enumerate", "eval", "exec", "filter", "float", "format", "frozenset", "getattr", "globals", "hasattr", "hash", "help", "hex", "id", "input", "int", "isinstance", "issubclass", "iter", "len", "list", "locals", "map", "max", "memoryview", "min", "next", "object", "oct", "open", "ord", "pow", "print", "property", "range", "repr", "reversed", "round", "set", "setattr", "slice", "sorted", "staticmethod", "str", "sum", "super", "tuple", "type", "vars", "zip"],
      literal: ["__debug__", "Ellipsis", "False", "None", "NotImplemented", "True"],
      type: ["Any", "Callable", "Coroutine", "Dict", "List", "Literal", "Generic", "Optional", "Sequence", "Set", "Tuple", "Type", "Union"]
    };
    let I = {
      className: "meta",
      begin: /^(>>>|\.\.\.) /
    };
    let W = {
      className: "subst",
      begin: /\{/,
      end: /\}/,
      keywords: Y,
      illegal: /#/
    };
    let J = {
      begin: /\{\{/,
      relevance: 0
    };
    let X = {
      className: "string",
      contains: [A.BACKSLASH_ESCAPE],
      variants: [{
        begin: /([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?'''/,
        end: /'''/,
        contains: [A.BACKSLASH_ESCAPE, I],
        relevance: 10
      }, {
        begin: /([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?"""/,
        end: /"""/,
        contains: [A.BACKSLASH_ESCAPE, I],
        relevance: 10
      }, {
        begin: /([fF][rR]|[rR][fF]|[fF])'''/,
        end: /'''/,
        contains: [A.BACKSLASH_ESCAPE, I, J, W]
      }, {
        begin: /([fF][rR]|[rR][fF]|[fF])"""/,
        end: /"""/,
        contains: [A.BACKSLASH_ESCAPE, I, J, W]
      }, {
        begin: /([uU]|[rR])'/,
        end: /'/,
        relevance: 10
      }, {
        begin: /([uU]|[rR])"/,
        end: /"/,
        relevance: 10
      }, {
        begin: /([bB]|[bB][rR]|[rR][bB])'/,
        end: /'/
      }, {
        begin: /([bB]|[bB][rR]|[rR][bB])"/,
        end: /"/
      }, {
        begin: /([fF][rR]|[rR][fF]|[fF])'/,
        end: /'/,
        contains: [A.BACKSLASH_ESCAPE, J, W]
      }, {
        begin: /([fF][rR]|[rR][fF]|[fF])"/,
        end: /"/,
        contains: [A.BACKSLASH_ESCAPE, J, W]
      }, A.APOS_STRING_MODE, A.QUOTE_STRING_MODE]
    };
    let F = "[0-9](_?[0-9])*";
    let V = "(\\b([0-9](_?[0-9])*))?\\.([0-9](_?[0-9])*)|\\b([0-9](_?[0-9])*)\\.";
    let K = {
      className: "number",
      relevance: 0,
      variants: [{
        begin: "(\\b([0-9](_?[0-9])*)|((\\b([0-9](_?[0-9])*))?\\.([0-9](_?[0-9])*)|\\b([0-9](_?[0-9])*)\\.))[eE][+-]?([0-9](_?[0-9])*)[jJ]?\\b"
      }, {
        begin: "((\\b([0-9](_?[0-9])*))?\\.([0-9](_?[0-9])*)|\\b([0-9](_?[0-9])*)\\.)[jJ]?"
      }, {
        begin: "\\b([1-9](_?[0-9])*|0+(_?0)*)[lLjJ]?\\b"
      }, {
        begin: "\\b0[bB](_?[01])+[lL]?\\b"
      }, {
        begin: "\\b0[oO](_?[0-7])+[lL]?\\b"
      }, {
        begin: "\\b0[xX](_?[0-9a-fA-F])+[lL]?\\b"
      }, {
        begin: "\\b([0-9](_?[0-9])*)[jJ]\\b"
      }]
    };
    let H = {
      className: "comment",
      begin: _79(/# type:/),
      end: /$/,
      keywords: Y,
      contains: [{
        begin: /# type:/
      }, {
        begin: /#/,
        end: /\b\B/,
        endsWithParent: true
      }]
    };
    let z = {
      className: "params",
      variants: [{
        className: "",
        begin: /\(\s*\)/,
        skip: true
      }, {
        begin: /\(/,
        end: /\)/,
        excludeBegin: true,
        excludeEnd: true,
        keywords: Y,
        contains: ["self", I, K, X, A.HASH_COMMENT_MODE]
      }]
    };
    W.contains = [X, K, I];
    return {
      name: "Python",
      aliases: ["py", "gyp", "ipython"],
      keywords: Y,
      illegal: /(<\/|->|\?)|=>/,
      contains: [I, K, {
        begin: /\bself\b/
      }, {
        beginKeywords: "if",
        relevance: 0
      }, X, H, A.HASH_COMMENT_MODE, {
        variants: [{
          className: "function",
          beginKeywords: "def"
        }, {
          className: "class",
          beginKeywords: "class"
        }],
        end: /:/,
        illegal: /[${=;\n,]/,
        contains: [A.UNDERSCORE_TITLE_MODE, z, {
          begin: /->/,
          endsWithParent: true,
          keywords: Y
        }]
      }, {
        className: "meta",
        begin: /^[\t ]*@/,
        end: /(?=#)|$/,
        contains: [K, z, X]
      }]
    };
  }
  uIA.exports = v79;
}