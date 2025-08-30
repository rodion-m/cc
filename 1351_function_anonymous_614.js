(N58, v3A) => {
  function y69(A) {
    let B = ["bool", "byte", "char", "decimal", "delegate", "double", "dynamic", "enum", "float", "int", "long", "nint", "nuint", "object", "sbyte", "short", "string", "ulong", "uint", "ushort"];
    let Q = ["public", "private", "protected", "static", "internal", "protected", "abstract", "async", "extern", "override", "unsafe", "virtual", "new", "sealed", "partial"];
    let Z = ["default", "false", "null", "true"];
    let G = ["abstract", "as", "base", "break", "case", "class", "const", "continue", "do", "else", "event", "explicit", "extern", "finally", "fixed", "for", "foreach", "goto", "if", "implicit", "in", "interface", "internal", "is", "lock", "namespace", "new", "operator", "out", "override", "params", "private", "protected", "public", "readonly", "record", "ref", "return", "sealed", "sizeof", "stackalloc", "static", "struct", "switch", "this", "throw", "try", "typeof", "unchecked", "unsafe", "using", "virtual", "void", "volatile", "while"];
    let Y = ["add", "alias", "and", "ascending", "async", "await", "by", "descending", "equals", "from", "get", "global", "group", "init", "into", "join", "let", "nameof", "not", "notnull", "on", "or", "orderby", "partial", "remove", "select", "set", "unmanaged", "value|0", "var", "when", "where", "with", "yield"];
    let I = {
      keyword: G.concat(Y),
      built_in: B,
      literal: Z
    };
    let W = A.inherit(A.TITLE_MODE, {
      begin: "[a-zA-Z](\\.?\\w)*"
    });
    let J = {
      className: "number",
      variants: [{
        begin: "\\b(0b[01']+)"
      }, {
        begin: "(-?)\\b([\\d']+(\\.[\\d']*)?|\\.[\\d']+)(u|U|l|L|ul|UL|f|F|b|B)"
      }, {
        begin: "(-?)(\\b0[xX][a-fA-F0-9']+|(\\b[\\d']+(\\.[\\d']*)?|\\.[\\d']+)([eE][-+]?[\\d']+)?)"
      }],
      relevance: 0
    };
    let X = {
      className: "string",
      begin: "@\"",
      end: "\"",
      contains: [{
        begin: "\"\""
      }]
    };
    let F = A.inherit(X, {
      illegal: /\n/
    });
    let V = {
      className: "subst",
      begin: /\{/,
      end: /\}/,
      keywords: I
    };
    let K = A.inherit(V, {
      illegal: /\n/
    });
    let H = {
      className: "string",
      begin: /\$"/,
      end: "\"",
      illegal: /\n/,
      contains: [{
        begin: /\{\{/
      }, {
        begin: /\}\}/
      }, A.BACKSLASH_ESCAPE, K]
    };
    let z = {
      className: "string",
      begin: /\$@"/,
      end: "\"",
      contains: [{
        begin: /\{\{/
      }, {
        begin: /\}\}/
      }, {
        begin: "\"\""
      }, V]
    };
    let D = A.inherit(z, {
      illegal: /\n/,
      contains: [{
        begin: /\{\{/
      }, {
        begin: /\}\}/
      }, {
        begin: "\"\""
      }, K]
    });
    V.contains = [z, H, X, A.APOS_STRING_MODE, A.QUOTE_STRING_MODE, J, A.C_BLOCK_COMMENT_MODE];
    K.contains = [D, H, F, A.APOS_STRING_MODE, A.QUOTE_STRING_MODE, J, A.inherit(A.C_BLOCK_COMMENT_MODE, {
      illegal: /\n/
    })];
    let C = {
      variants: [z, H, X, A.APOS_STRING_MODE, A.QUOTE_STRING_MODE]
    };
    let w = {
      begin: "<",
      end: ">",
      contains: [{
        beginKeywords: "in out"
      }, W]
    };
    let L = A.IDENT_RE + "(<" + A.IDENT_RE + "(\\s*,\\s*" + A.IDENT_RE + ")*>)?(\\[\\])?";
    let N = {
      begin: "@" + A.IDENT_RE,
      relevance: 0
    };
    return {
      name: "C#",
      aliases: ["cs", "c#"],
      keywords: I,
      illegal: /::/,
      contains: [A.COMMENT("///", "$", {
        returnBegin: true,
        contains: [{
          className: "doctag",
          variants: [{
            begin: "///",
            relevance: 0
          }, {
            begin: "<!--|-->"
          }, {
            begin: "</?",
            end: ">"
          }]
        }]
      }), A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, {
        className: "meta",
        begin: "#",
        end: "$",
        keywords: {
          "meta-keyword": "if else elif endif define undef warning error line region endregion pragma checksum"
        }
      }, C, J, {
        beginKeywords: "class interface",
        relevance: 0,
        end: /[{;=]/,
        illegal: /[^\s:,]/,
        contains: [{
          beginKeywords: "where class"
        }, W, w, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE]
      }, {
        beginKeywords: "namespace",
        relevance: 0,
        end: /[{;=]/,
        illegal: /[^\s:]/,
        contains: [W, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE]
      }, {
        beginKeywords: "record",
        relevance: 0,
        end: /[{;=]/,
        illegal: /[^\s:]/,
        contains: [W, w, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE]
      }, {
        className: "meta",
        begin: "^\\s*\\[",
        excludeBegin: true,
        end: "\\]",
        excludeEnd: true,
        contains: [{
          className: "meta-string",
          begin: /"/,
          end: /"/
        }]
      }, {
        beginKeywords: "new return throw await else",
        relevance: 0
      }, {
        className: "function",
        begin: "(" + L + "\\s+)+" + A.IDENT_RE + "\\s*(<.+>\\s*)?\\(",
        returnBegin: true,
        end: /\s*[{;=]/,
        excludeEnd: true,
        keywords: I,
        contains: [{
          beginKeywords: Q.join(" "),
          relevance: 0
        }, {
          begin: A.IDENT_RE + "\\s*(<.+>\\s*)?\\(",
          returnBegin: true,
          contains: [A.TITLE_MODE, w],
          relevance: 0
        }, {
          className: "params",
          begin: /\(/,
          end: /\)/,
          excludeBegin: true,
          excludeEnd: true,
          keywords: I,
          relevance: 0,
          contains: [C, J, A.C_BLOCK_COMMENT_MODE]
        }, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE]
      }, N]
    };
  }
  v3A.exports = y69;
}