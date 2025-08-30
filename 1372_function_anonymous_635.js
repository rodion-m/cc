(c58, MZA) => {
  function H59(A) {
    let Q = "([a-z'][a-zA-Z0-9_']*:[a-z'][a-zA-Z0-9_']*|[a-z'][a-zA-Z0-9_']*)";
    let Z = {
      keyword: "after and andalso|10 band begin bnot bor bsl bzr bxor case catch cond div end fun if let not of orelse|10 query receive rem try when xor",
      literal: "false true"
    };
    let G = A.COMMENT("%", "$");
    let Y = {
      className: "number",
      begin: "\\b(\\d+(_\\d+)*#[a-fA-F0-9]+(_[a-fA-F0-9]+)*|\\d+(_\\d+)*(\\.\\d+(_\\d+)*)?([eE][-+]?\\d+)?)",
      relevance: 0
    };
    let I = {
      begin: "fun\\s+[a-z'][a-zA-Z0-9_']*/\\d+"
    };
    let W = {
      begin: Q + "\\(",
      end: "\\)",
      returnBegin: true,
      relevance: 0,
      contains: [{
        begin: Q,
        relevance: 0
      }, {
        begin: "\\(",
        end: "\\)",
        endsWithParent: true,
        returnEnd: true,
        relevance: 0
      }]
    };
    let J = {
      begin: /\{/,
      end: /\}/,
      relevance: 0
    };
    let X = {
      begin: "\\b_([A-Z][A-Za-z0-9_]*)?",
      relevance: 0
    };
    let F = {
      begin: "[A-Z][a-zA-Z0-9_]*",
      relevance: 0
    };
    let V = {
      begin: "#" + A.UNDERSCORE_IDENT_RE,
      relevance: 0,
      returnBegin: true,
      contains: [{
        begin: "#" + A.UNDERSCORE_IDENT_RE,
        relevance: 0
      }, {
        begin: /\{/,
        end: /\}/,
        relevance: 0
      }]
    };
    let K = {
      beginKeywords: "fun receive if try case",
      end: "end",
      keywords: Z
    };
    K.contains = [G, I, A.inherit(A.APOS_STRING_MODE, {
      className: ""
    }), K, W, A.QUOTE_STRING_MODE, Y, J, X, F, V];
    let H = [G, I, K, W, A.QUOTE_STRING_MODE, Y, J, X, F, V];
    W.contains[1].contains = H;
    J.contains = H;
    V.contains[1].contains = H;
    let z = ["-module", "-record", "-undef", "-export", "-ifdef", "-ifndef", "-author", "-copyright", "-doc", "-vsn", "-import", "-include", "-include_lib", "-compile", "-define", "-else", "-endif", "-file", "-behaviour", "-behavior", "-spec"];
    let D = {
      className: "params",
      begin: "\\(",
      end: "\\)",
      contains: H
    };
    return {
      name: "Erlang",
      aliases: ["erl"],
      keywords: Z,
      illegal: "(</|\\*=|\\+=|-=|/\\*|\\*/|\\(\\*|\\*\\))",
      contains: [{
        className: "function",
        begin: "^[a-z'][a-zA-Z0-9_']*\\s*\\(",
        end: "->",
        returnBegin: true,
        illegal: "\\(|#|//|/\\*|\\\\|:|;",
        contains: [D, A.inherit(A.TITLE_MODE, {
          begin: "[a-z'][a-zA-Z0-9_']*"
        })],
        starts: {
          end: ";|\\.",
          keywords: Z,
          contains: H
        }
      }, G, {
        begin: "^-",
        end: "\\.",
        relevance: 0,
        excludeEnd: true,
        returnBegin: true,
        keywords: {
          $pattern: "-" + A.IDENT_RE,
          keyword: z.map(C => `${C}|1.5`).join(" ")
        },
        contains: [D]
      }, Y, A.QUOTE_STRING_MODE, V, X, F, J, {
        begin: /\.$/
      }]
    };
  }
  MZA.exports = H59;
}