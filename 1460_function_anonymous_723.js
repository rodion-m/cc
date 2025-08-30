(L78, rIA) => {
  function l79(A) {
    function B(M) {
      return M.map(function (P) {
        return P.split("").map(function (_) {
          return "\\" + _;
        }).join("");
      }).join("|");
    }
    let Q = "~?[a-z$_][0-9a-zA-Z$_]*";
    let Z = "`?[A-Z$_][0-9a-zA-Z$_]*";
    let G = "'?[a-z$_][0-9a-z$_]*";
    let Y = "\\s*:\\s*[a-z$_][0-9a-z$_]*(\\(\\s*(" + G + "\\s*(," + G + "\\s*)*)?\\))?";
    let I = Q + "(" + Y + "){0,2}";
    let W = "(" + B(["||", "++", "**", "+.", "*", "/", "*.", "/.", "..."]) + "|\\|>|&&|==|===)";
    let J = "\\s+" + W + "\\s+";
    let X = {
      keyword: "and as asr assert begin class constraint do done downto else end exception external for fun function functor if in include inherit initializer land lazy let lor lsl lsr lxor match method mod module mutable new nonrec object of open or private rec sig struct then to try type val virtual when while with",
      built_in: "array bool bytes char exn|5 float int int32 int64 list lazy_t|5 nativeint|5 ref string unit ",
      literal: "true false"
    };
    let F = "\\b(0[xX][a-fA-F0-9_]+[Lln]?|0[oO][0-7_]+[Lln]?|0[bB][01_]+[Lln]?|[0-9][0-9_]*([Lln]|(\\.[0-9_]*)?([eE][-+]?[0-9_]+)?)?)";
    let V = {
      className: "number",
      relevance: 0,
      variants: [{
        begin: F
      }, {
        begin: "\\(-" + F + "\\)"
      }]
    };
    let K = {
      className: "operator",
      relevance: 0,
      begin: W
    };
    let H = [{
      className: "identifier",
      relevance: 0,
      begin: Q
    }, K, V];
    let z = [A.QUOTE_STRING_MODE, K, {
      className: "module",
      begin: "\\b" + Z,
      returnBegin: true,
      end: ".",
      contains: [{
        className: "identifier",
        begin: Z,
        relevance: 0
      }]
    }];
    let D = [{
      className: "module",
      begin: "\\b" + Z,
      returnBegin: true,
      end: ".",
      relevance: 0,
      contains: [{
        className: "identifier",
        begin: Z,
        relevance: 0
      }]
    }];
    let C = {
      begin: Q,
      end: "(,|\\n|\\))",
      relevance: 0,
      contains: [K, {
        className: "typing",
        begin: ":",
        end: "(,|\\n)",
        returnBegin: true,
        relevance: 0,
        contains: D
      }]
    };
    let w = {
      className: "function",
      relevance: 0,
      keywords: X,
      variants: [{
        begin: "\\s(\\(\\.?.*?\\)|" + Q + ")\\s*=>",
        end: "\\s*=>",
        returnBegin: true,
        relevance: 0,
        contains: [{
          className: "params",
          variants: [{
            begin: Q
          }, {
            begin: I
          }, {
            begin: /\(\s*\)/
          }]
        }]
      }, {
        begin: "\\s\\(\\.?[^;\\|]*\\)\\s*=>",
        end: "\\s=>",
        returnBegin: true,
        relevance: 0,
        contains: [{
          className: "params",
          relevance: 0,
          variants: [C]
        }]
      }, {
        begin: "\\(\\.\\s" + Q + "\\)\\s*=>"
      }]
    };
    z.push(w);
    let L = {
      className: "constructor",
      begin: Z + "\\(",
      end: "\\)",
      illegal: "\\n",
      keywords: X,
      contains: [A.QUOTE_STRING_MODE, K, {
        className: "params",
        begin: "\\b" + Q
      }]
    };
    let N = {
      className: "pattern-match",
      begin: "\\|",
      returnBegin: true,
      keywords: X,
      end: "=>",
      relevance: 0,
      contains: [L, K, {
        relevance: 0,
        className: "constructor",
        begin: Z
      }]
    };
    let T = {
      className: "module-access",
      keywords: X,
      returnBegin: true,
      variants: [{
        begin: "\\b(" + Z + "\\.)+" + Q
      }, {
        begin: "\\b(" + Z + "\\.)+\\(",
        end: "\\)",
        returnBegin: true,
        contains: [w, {
          begin: "\\(",
          end: "\\)",
          skip: true
        }].concat(z)
      }, {
        begin: "\\b(" + Z + "\\.)+\\{",
        end: /\}/
      }],
      contains: z
    };
    D.push(T);
    return {
      name: "ReasonML",
      aliases: ["re"],
      keywords: X,
      illegal: "(:-|:=|\\$\\{|\\+=)",
      contains: [A.COMMENT("/\\*", "\\*/", {
        illegal: "^(#,\\/\\/)"
      }), {
        className: "character",
        begin: "'(\\\\[^']+|[^'])'",
        illegal: "\\n",
        relevance: 0
      }, A.QUOTE_STRING_MODE, {
        className: "literal",
        begin: "\\(\\)",
        relevance: 0
      }, {
        className: "literal",
        begin: "\\[\\|",
        end: "\\|\\]",
        relevance: 0,
        contains: H
      }, {
        className: "literal",
        begin: "\\[",
        end: "\\]",
        relevance: 0,
        contains: H
      }, L, {
        className: "operator",
        begin: J,
        illegal: "-->",
        relevance: 0
      }, V, A.C_LINE_COMMENT_MODE, N, w, {
        className: "module-def",
        begin: "\\bmodule\\s+" + Q + "\\s+" + Z + "\\s+=\\s+\\{",
        end: /\}/,
        returnBegin: true,
        keywords: X,
        relevance: 0,
        contains: [{
          className: "module",
          relevance: 0,
          begin: Z
        }, {
          begin: /\{/,
          end: /\}/,
          skip: true
        }].concat(z)
      }, T]
    };
  }
  rIA.exports = l79;
}