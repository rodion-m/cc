(u58, EZA) => {
  function I59(A) {
    if (!A) {
      return null;
    }
    if (typeof A === "string") {
      return A;
    }
    return A.source;
  }
  function W59(A) {
    return UZA("(?=", A, ")");
  }
  function UZA(...A) {
    return A.map(Q => I59(Q)).join("");
  }
  function J59(A) {
    let Q = {
      keyword: "and then defined module in return redo if BEGIN retry end for self when next until do begin unless END rescue else break undef not super class case require yield alias while ensure elsif or include attr_reader attr_writer attr_accessor __FILE__",
      built_in: "proc lambda",
      literal: "true false nil"
    };
    let Z = {
      className: "doctag",
      begin: "@[A-Za-z]+"
    };
    let G = {
      begin: "#<",
      end: ">"
    };
    let Y = [A.COMMENT("#", "$", {
      contains: [Z]
    }), A.COMMENT("^=begin", "^=end", {
      contains: [Z],
      relevance: 10
    }), A.COMMENT("^__END__", "\\n$")];
    let I = {
      className: "subst",
      begin: /#\{/,
      end: /\}/,
      keywords: Q
    };
    let W = {
      className: "string",
      contains: [A.BACKSLASH_ESCAPE, I],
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
        begin: /%[qQwWx]?\(/,
        end: /\)/
      }, {
        begin: /%[qQwWx]?\[/,
        end: /\]/
      }, {
        begin: /%[qQwWx]?\{/,
        end: /\}/
      }, {
        begin: /%[qQwWx]?</,
        end: />/
      }, {
        begin: /%[qQwWx]?\//,
        end: /\//
      }, {
        begin: /%[qQwWx]?%/,
        end: /%/
      }, {
        begin: /%[qQwWx]?-/,
        end: /-/
      }, {
        begin: /%[qQwWx]?\|/,
        end: /\|/
      }, {
        begin: /\B\?(\\\d{1,3})/
      }, {
        begin: /\B\?(\\x[A-Fa-f0-9]{1,2})/
      }, {
        begin: /\B\?(\\u\{?[A-Fa-f0-9]{1,6}\}?)/
      }, {
        begin: /\B\?(\\M-\\C-|\\M-\\c|\\c\\M-|\\M-|\\C-\\M-)[\x20-\x7e]/
      }, {
        begin: /\B\?\\(c|C-)[\x20-\x7e]/
      }, {
        begin: /\B\?\\?\S/
      }, {
        begin: /<<[-~]?'?(\w+)\n(?:[^\n]*\n)*?\s*\1\b/,
        returnBegin: true,
        contains: [{
          begin: /<<[-~]?'?/
        }, A.END_SAME_AS_BEGIN({
          begin: /(\w+)/,
          end: /(\w+)/,
          contains: [A.BACKSLASH_ESCAPE, I]
        })]
      }]
    };
    let J = "[1-9](_?[0-9])*|0";
    let X = "[0-9](_?[0-9])*";
    let F = {
      className: "number",
      relevance: 0,
      variants: [{
        begin: "\\b([1-9](_?[0-9])*|0)(\\.([0-9](_?[0-9])*))?([eE][+-]?([0-9](_?[0-9])*)|r)?i?\\b"
      }, {
        begin: "\\b0[dD][0-9](_?[0-9])*r?i?\\b"
      }, {
        begin: "\\b0[bB][0-1](_?[0-1])*r?i?\\b"
      }, {
        begin: "\\b0[oO][0-7](_?[0-7])*r?i?\\b"
      }, {
        begin: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*r?i?\\b"
      }, {
        begin: "\\b0(_?[0-7])+r?i?\\b"
      }]
    };
    let V = {
      className: "params",
      begin: "\\(",
      end: "\\)",
      endsParent: true,
      keywords: Q
    };
    let K = [W, {
      className: "class",
      beginKeywords: "class module",
      end: "$|;",
      illegal: /=/,
      contains: [A.inherit(A.TITLE_MODE, {
        begin: "[A-Za-z_]\\w*(::\\w+)*(\\?|!)?"
      }), {
        begin: "<\\s*",
        contains: [{
          begin: "(" + A.IDENT_RE + "::)?" + A.IDENT_RE,
          relevance: 0
        }]
      }].concat(Y)
    }, {
      className: "function",
      begin: UZA(/def\s+/, W59("([a-zA-Z_]\\w*[!?=]?|[-+~]@|<<|>>|=~|===?|<=>|[<>]=?|\\*\\*|[-/+%^&*~`|]|\\[\\]=?)\\s*(\\(|;|$)")),
      relevance: 0,
      keywords: "def",
      end: "$|;",
      contains: [A.inherit(A.TITLE_MODE, {
        begin: "([a-zA-Z_]\\w*[!?=]?|[-+~]@|<<|>>|=~|===?|<=>|[<>]=?|\\*\\*|[-/+%^&*~`|]|\\[\\]=?)"
      }), V].concat(Y)
    }, {
      begin: A.IDENT_RE + "::"
    }, {
      className: "symbol",
      begin: A.UNDERSCORE_IDENT_RE + "(!|\\?)?:",
      relevance: 0
    }, {
      className: "symbol",
      begin: ":(?!\\s)",
      contains: [W, {
        begin: "([a-zA-Z_]\\w*[!?=]?|[-+~]@|<<|>>|=~|===?|<=>|[<>]=?|\\*\\*|[-/+%^&*~`|]|\\[\\]=?)"
      }],
      relevance: 0
    }, F, {
      className: "variable",
      begin: "(\\$\\W)|((\\$|@@?)(\\w+))(?=[^@$?])(?![A-Za-z])(?![@$?'])"
    }, {
      className: "params",
      begin: /\|/,
      end: /\|/,
      relevance: 0,
      keywords: Q
    }, {
      begin: "(" + A.RE_STARTERS_RE + "|unless)\\s*",
      keywords: "unless",
      contains: [{
        className: "regexp",
        contains: [A.BACKSLASH_ESCAPE, I],
        illegal: /\n/,
        variants: [{
          begin: "/",
          end: "/[a-z]*"
        }, {
          begin: /%r\{/,
          end: /\}[a-z]*/
        }, {
          begin: "%r\\(",
          end: "\\)[a-z]*"
        }, {
          begin: "%r!",
          end: "![a-z]*"
        }, {
          begin: "%r\\[",
          end: "\\][a-z]*"
        }]
      }].concat(G, Y),
      relevance: 0
    }].concat(G, Y);
    I.contains = K;
    V.contains = K;
    let H = "[>?]>";
    let z = "[\\w#]+\\(\\w+\\):\\d+:\\d+>";
    let D = "(\\w+-)?\\d+\\.\\d+\\.\\d+(p\\d+)?[^\\d][^>]+>";
    let C = [{
      begin: /^\s*=>/,
      starts: {
        end: "$",
        contains: K
      }
    }, {
      className: "meta",
      begin: "^(" + H + "|" + z + "|" + D + ")(?=[ ])",
      starts: {
        end: "$",
        contains: K
      }
    }];
    Y.unshift(G);
    return {
      name: "Ruby",
      aliases: ["rb", "gemspec", "podspec", "thor", "irb"],
      keywords: Q,
      illegal: /\/\*/,
      contains: [A.SHEBANG({
        binary: "ruby"
      })].concat(C).concat(Y).concat(K)
    };
  }
  EZA.exports = J59;
}