(T58, p3A) => {
  function n69(A) {
    let B = {
      className: "subst",
      variants: [{
        begin: "\\$[A-Za-z0-9_]+"
      }]
    };
    let Q = {
      className: "subst",
      variants: [{
        begin: /\$\{/,
        end: /\}/
      }],
      keywords: "true false null this is new super"
    };
    let Z = {
      className: "string",
      variants: [{
        begin: "r'''",
        end: "'''"
      }, {
        begin: "r\"\"\"",
        end: "\"\"\""
      }, {
        begin: "r'",
        end: "'",
        illegal: "\\n"
      }, {
        begin: "r\"",
        end: "\"",
        illegal: "\\n"
      }, {
        begin: "'''",
        end: "'''",
        contains: [A.BACKSLASH_ESCAPE, B, Q]
      }, {
        begin: "\"\"\"",
        end: "\"\"\"",
        contains: [A.BACKSLASH_ESCAPE, B, Q]
      }, {
        begin: "'",
        end: "'",
        illegal: "\\n",
        contains: [A.BACKSLASH_ESCAPE, B, Q]
      }, {
        begin: "\"",
        end: "\"",
        illegal: "\\n",
        contains: [A.BACKSLASH_ESCAPE, B, Q]
      }]
    };
    Q.contains = [A.C_NUMBER_MODE, Z];
    let G = ["Comparable", "DateTime", "Duration", "Function", "Iterable", "Iterator", "List", "Map", "Match", "Object", "Pattern", "RegExp", "Set", "Stopwatch", "String", "StringBuffer", "StringSink", "Symbol", "Type", "Uri", "bool", "double", "int", "num", "Element", "ElementList"];
    let Y = G.map(W => `${W}?`);
    return {
      name: "Dart",
      keywords: {
        keyword: "abstract as assert async await break case catch class const continue covariant default deferred do dynamic else enum export extends extension external factory false final finally for Function get hide if implements import in inferface is late library mixin new null on operator part required rethrow return set show static super switch sync this throw true try typedef var void while with yield",
        built_in: G.concat(Y).concat(["Never", "Null", "dynamic", "print", "document", "querySelector", "querySelectorAll", "window"]),
        $pattern: /[A-Za-z][A-Za-z0-9_]*\??/
      },
      contains: [Z, A.COMMENT(/\/\*\*(?!\/)/, /\*\//, {
        subLanguage: "markdown",
        relevance: 0
      }), A.COMMENT(/\/{3,} ?/, /$/, {
        contains: [{
          subLanguage: "markdown",
          begin: ".",
          end: "$",
          relevance: 0
        }]
      }), A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, {
        className: "class",
        beginKeywords: "class interface",
        end: /\{/,
        excludeEnd: true,
        contains: [{
          beginKeywords: "extends implements"
        }, A.UNDERSCORE_TITLE_MODE]
      }, A.C_NUMBER_MODE, {
        className: "meta",
        begin: "@[A-Za-z]+"
      }, {
        begin: "=>"
      }]
    };
  }
  p3A.exports = n69;
}