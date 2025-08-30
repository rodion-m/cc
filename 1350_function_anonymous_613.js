(q58, _3A) => {
  function j69(A) {
    let I = {
      $pattern: "[a-zA-Z_]\\w*[!?=]?",
      keyword: "abstract alias annotation as as? asm begin break case class def do else elsif end ensure enum extend for fun if include instance_sizeof is_a? lib macro module next nil? of out pointerof private protected rescue responds_to? return require select self sizeof struct super then type typeof union uninitialized unless until verbatim when while with yield __DIR__ __END_LINE__ __FILE__ __LINE__",
      literal: "false nil true"
    };
    let W = {
      className: "subst",
      begin: /#\{/,
      end: /\}/,
      keywords: I
    };
    let J = {
      className: "template-variable",
      variants: [{
        begin: "\\{\\{",
        end: "\\}\\}"
      }, {
        begin: "\\{%",
        end: "%\\}"
      }],
      keywords: I
    };
    function X(C, w) {
      let L = [{
        begin: C,
        end: w
      }];
      L[0].contains = L;
      return L;
    }
    let F = {
      className: "string",
      contains: [A.BACKSLASH_ESCAPE, W],
      variants: [{
        begin: /'/,
        end: /'/
      }, {
        begin: /"/,
        end: /"/
      }, {
        begin: /`/,
        end: /`/
      }, {
        begin: "%[Qwi]?\\(",
        end: "\\)",
        contains: X("\\(", "\\)")
      }, {
        begin: "%[Qwi]?\\[",
        end: "\\]",
        contains: X("\\[", "\\]")
      }, {
        begin: "%[Qwi]?\\{",
        end: /\}/,
        contains: X(/\{/, /\}/)
      }, {
        begin: "%[Qwi]?<",
        end: ">",
        contains: X("<", ">")
      }, {
        begin: "%[Qwi]?\\|",
        end: "\\|"
      }, {
        begin: /<<-\w+$/,
        end: /^\s*\w+$/
      }],
      relevance: 0
    };
    let V = {
      className: "string",
      variants: [{
        begin: "%q\\(",
        end: "\\)",
        contains: X("\\(", "\\)")
      }, {
        begin: "%q\\[",
        end: "\\]",
        contains: X("\\[", "\\]")
      }, {
        begin: "%q\\{",
        end: /\}/,
        contains: X(/\{/, /\}/)
      }, {
        begin: "%q<",
        end: ">",
        contains: X("<", ">")
      }, {
        begin: "%q\\|",
        end: "\\|"
      }, {
        begin: /<<-'\w+'$/,
        end: /^\s*\w+$/
      }],
      relevance: 0
    };
    let K = {
      begin: "(?!%\\})(" + A.RE_STARTERS_RE + "|\\n|\\b(case|if|select|unless|until|when|while)\\b)\\s*",
      keywords: "case if select unless until when while",
      contains: [{
        className: "regexp",
        contains: [A.BACKSLASH_ESCAPE, W],
        variants: [{
          begin: "//[a-z]*",
          relevance: 0
        }, {
          begin: "/(?!\\/)",
          end: "/[a-z]*"
        }]
      }],
      relevance: 0
    };
    let H = {
      className: "regexp",
      contains: [A.BACKSLASH_ESCAPE, W],
      variants: [{
        begin: "%r\\(",
        end: "\\)",
        contains: X("\\(", "\\)")
      }, {
        begin: "%r\\[",
        end: "\\]",
        contains: X("\\[", "\\]")
      }, {
        begin: "%r\\{",
        end: /\}/,
        contains: X(/\{/, /\}/)
      }, {
        begin: "%r<",
        end: ">",
        contains: X("<", ">")
      }, {
        begin: "%r\\|",
        end: "\\|"
      }],
      relevance: 0
    };
    let z = {
      className: "meta",
      begin: "@\\[",
      end: "\\]",
      contains: [A.inherit(A.QUOTE_STRING_MODE, {
        className: "meta-string"
      })]
    };
    let D = [J, F, V, H, K, z, A.HASH_COMMENT_MODE, {
      className: "class",
      beginKeywords: "class module struct",
      end: "$|;",
      illegal: /=/,
      contains: [A.HASH_COMMENT_MODE, A.inherit(A.TITLE_MODE, {
        begin: "[A-Za-z_]\\w*(::\\w+)*(\\?|!)?"
      }), {
        begin: "<"
      }]
    }, {
      className: "class",
      beginKeywords: "lib enum union",
      end: "$|;",
      illegal: /=/,
      contains: [A.HASH_COMMENT_MODE, A.inherit(A.TITLE_MODE, {
        begin: "[A-Za-z_]\\w*(::\\w+)*(\\?|!)?"
      })]
    }, {
      beginKeywords: "annotation",
      end: "$|;",
      illegal: /=/,
      contains: [A.HASH_COMMENT_MODE, A.inherit(A.TITLE_MODE, {
        begin: "[A-Za-z_]\\w*(::\\w+)*(\\?|!)?"
      })],
      relevance: 2
    }, {
      className: "function",
      beginKeywords: "def",
      end: /\B\b/,
      contains: [A.inherit(A.TITLE_MODE, {
        begin: "[a-zA-Z_]\\w*[!?=]?|[-+~]@|<<|>>|[=!]~|===?|<=>|[<>]=?|\\*\\*|[-/+%^&*~|]|//|//=|&[-+*]=?|&\\*\\*|\\[\\][=?]?",
        endsParent: true
      })]
    }, {
      className: "function",
      beginKeywords: "fun macro",
      end: /\B\b/,
      contains: [A.inherit(A.TITLE_MODE, {
        begin: "[a-zA-Z_]\\w*[!?=]?|[-+~]@|<<|>>|[=!]~|===?|<=>|[<>]=?|\\*\\*|[-/+%^&*~|]|//|//=|&[-+*]=?|&\\*\\*|\\[\\][=?]?",
        endsParent: true
      })],
      relevance: 2
    }, {
      className: "symbol",
      begin: A.UNDERSCORE_IDENT_RE + "(!|\\?)?:",
      relevance: 0
    }, {
      className: "symbol",
      begin: ":",
      contains: [F, {
        begin: "[a-zA-Z_]\\w*[!?=]?|[-+~]@|<<|>>|[=!]~|===?|<=>|[<>]=?|\\*\\*|[-/+%^&*~|]|//|//=|&[-+*]=?|&\\*\\*|\\[\\][=?]?"
      }],
      relevance: 0
    }, {
      className: "number",
      variants: [{
        begin: "\\b0b([01_]+)(_?[ui](8|16|32|64|128))?"
      }, {
        begin: "\\b0o([0-7_]+)(_?[ui](8|16|32|64|128))?"
      }, {
        begin: "\\b0x([A-Fa-f0-9_]+)(_?[ui](8|16|32|64|128))?"
      }, {
        begin: "\\b([1-9][0-9_]*[0-9]|[0-9])(\\.[0-9][0-9_]*)?([eE]_?[-+]?[0-9_]*)?(_?f(32|64))?(?!_)"
      }, {
        begin: "\\b([1-9][0-9_]*|0)(_?[ui](8|16|32|64|128))?"
      }],
      relevance: 0
    }];
    W.contains = D;
    J.contains = D.slice(1);
    return {
      name: "Crystal",
      aliases: ["cr"],
      keywords: I,
      contains: D
    };
  }
  _3A.exports = j69;
}