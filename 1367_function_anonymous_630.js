(h58, HZA) => {
  function G59(A) {
    let Z = {
      $pattern: "[a-zA-Z_][a-zA-Z0-9_.]*(!|\\?)?",
      keyword: "and false then defined module in return redo retry end for true self when next until do begin unless nil break not case cond alias while ensure or include use alias fn quote require import with|0"
    };
    let G = {
      className: "subst",
      begin: /#\{/,
      end: /\}/,
      keywords: Z
    };
    let Y = {
      className: "number",
      begin: "(\\b0o[0-7_]+)|(\\b0b[01_]+)|(\\b0x[0-9a-fA-F_]+)|(-?\\b[1-9][0-9_]*(\\.[0-9_]+([eE][-+]?[0-9]+)?)?)",
      relevance: 0
    };
    let I = `[/|([{<"']`;
    let W = {
      className: "string",
      begin: `~[a-z](?=[/|([{<"'])`,
      contains: [{
        endsParent: true,
        contains: [{
          contains: [A.BACKSLASH_ESCAPE, G],
          variants: [{
            begin: /"/,
            end: /"/
          }, {
            begin: /'/,
            end: /'/
          }, {
            begin: /\//,
            end: /\//
          }, {
            begin: /\|/,
            end: /\|/
          }, {
            begin: /\(/,
            end: /\)/
          }, {
            begin: /\[/,
            end: /\]/
          }, {
            begin: /\{/,
            end: /\}/
          }, {
            begin: /</,
            end: />/
          }]
        }]
      }]
    };
    let J = {
      className: "string",
      begin: `~[A-Z](?=[/|([{<"'])`,
      contains: [{
        begin: /"/,
        end: /"/
      }, {
        begin: /'/,
        end: /'/
      }, {
        begin: /\//,
        end: /\//
      }, {
        begin: /\|/,
        end: /\|/
      }, {
        begin: /\(/,
        end: /\)/
      }, {
        begin: /\[/,
        end: /\]/
      }, {
        begin: /\{/,
        end: /\}/
      }, {
        begin: /</,
        end: />/
      }]
    };
    let X = {
      className: "string",
      contains: [A.BACKSLASH_ESCAPE, G],
      variants: [{
        begin: /"""/,
        end: /"""/
      }, {
        begin: /'''/,
        end: /'''/
      }, {
        begin: /~S"""/,
        end: /"""/,
        contains: []
      }, {
        begin: /~S"/,
        end: /"/,
        contains: []
      }, {
        begin: /~S'''/,
        end: /'''/,
        contains: []
      }, {
        begin: /~S'/,
        end: /'/,
        contains: []
      }, {
        begin: /'/,
        end: /'/
      }, {
        begin: /"/,
        end: /"/
      }]
    };
    let F = {
      className: "function",
      beginKeywords: "def defp defmacro",
      end: /\B\b/,
      contains: [A.inherit(A.TITLE_MODE, {
        begin: "[a-zA-Z_][a-zA-Z0-9_.]*(!|\\?)?",
        endsParent: true
      })]
    };
    let V = A.inherit(F, {
      className: "class",
      beginKeywords: "defimpl defmodule defprotocol defrecord",
      end: /\bdo\b|$|;/
    });
    let K = [X, J, W, A.HASH_COMMENT_MODE, V, F, {
      begin: "::"
    }, {
      className: "symbol",
      begin: ":(?![\\s:])",
      contains: [X, {
        begin: "[a-zA-Z_]\\w*[!?=]?|[-+~]@|<<|>>|=~|===?|<=>|[<>]=?|\\*\\*|[-/+%^&*~`|]|\\[\\]=?"
      }],
      relevance: 0
    }, {
      className: "symbol",
      begin: "[a-zA-Z_][a-zA-Z0-9_.]*(!|\\?)?:(?!:)",
      relevance: 0
    }, Y, {
      className: "variable",
      begin: "(\\$\\W)|((\\$|@@?)(\\w+))"
    }, {
      begin: "->"
    }, {
      begin: "(" + A.RE_STARTERS_RE + ")\\s*",
      contains: [A.HASH_COMMENT_MODE, {
        begin: /\/: (?=\d+\s*[,\]])/,
        relevance: 0,
        contains: [Y]
      }, {
        className: "regexp",
        illegal: "\\n",
        contains: [A.BACKSLASH_ESCAPE, G],
        variants: [{
          begin: "/",
          end: "/[a-z]*"
        }, {
          begin: "%r\\[",
          end: "\\][a-z]*"
        }]
      }],
      relevance: 0
    }];
    G.contains = K;
    return {
      name: "Elixir",
      keywords: Z,
      contains: K
    };
  }
  HZA.exports = G59;
}