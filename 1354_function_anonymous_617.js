(O58, m3A) => {
  function c69(A) {
    let B = {
      $pattern: A.UNDERSCORE_IDENT_RE,
      keyword: "abstract alias align asm assert auto body break byte case cast catch class const continue debug default delete deprecated do else enum export extern final finally for foreach foreach_reverse|10 goto if immutable import in inout int interface invariant is lazy macro mixin module new nothrow out override package pragma private protected public pure ref return scope shared static struct super switch synchronized template this throw try typedef typeid typeof union unittest version void volatile while with __FILE__ __LINE__ __gshared|10 __thread __traits __DATE__ __EOF__ __TIME__ __TIMESTAMP__ __VENDOR__ __VERSION__",
      built_in: "bool cdouble cent cfloat char creal dchar delegate double dstring float function idouble ifloat ireal long real short string ubyte ucent uint ulong ushort wchar wstring",
      literal: "false null true"
    };
    let Q = "(0|[1-9][\\d_]*)";
    let Z = "(0|[1-9][\\d_]*|\\d[\\d_]*|[\\d_]+?\\d)";
    let G = "0[bB][01_]+";
    let Y = "([\\da-fA-F][\\da-fA-F_]*|_[\\da-fA-F][\\da-fA-F_]*)";
    let I = "0[xX]([\\da-fA-F][\\da-fA-F_]*|_[\\da-fA-F][\\da-fA-F_]*)";
    let W = "([eE][+-]?(0|[1-9][\\d_]*|\\d[\\d_]*|[\\d_]+?\\d))";
    let J = "((0|[1-9][\\d_]*|\\d[\\d_]*|[\\d_]+?\\d)(\\.\\d*|" + W + ")|\\d+\\.(0|[1-9][\\d_]*|\\d[\\d_]*|[\\d_]+?\\d)|\\.(0|[1-9][\\d_]*)" + W + "?)";
    let X = "(0[xX](([\\da-fA-F][\\da-fA-F_]*|_[\\da-fA-F][\\da-fA-F_]*)\\.([\\da-fA-F][\\da-fA-F_]*|_[\\da-fA-F][\\da-fA-F_]*)|\\.?([\\da-fA-F][\\da-fA-F_]*|_[\\da-fA-F][\\da-fA-F_]*))[pP][+-]?(0|[1-9][\\d_]*|\\d[\\d_]*|[\\d_]+?\\d))";
    let F = "((0|[1-9][\\d_]*)|0[bB][01_]+|" + I + ")";
    let V = "(" + X + "|" + J + ")";
    let K = `\\\\(['"\\?\\\\abfnrtv]|u[\\dA-Fa-f]{4}|[0-7]{1,3}|x[\\dA-Fa-f]{2}|U[\\dA-Fa-f]{8})|&[a-zA-Z\\d]{2,};`;
    let H = {
      className: "number",
      begin: "\\b" + F + "(L|u|U|Lu|LU|uL|UL)?",
      relevance: 0
    };
    let z = {
      className: "number",
      begin: "\\b(" + V + "([fF]|L|i|[fF]i|Li)?|" + F + "(i|[fF]i|Li))",
      relevance: 0
    };
    let D = {
      className: "string",
      begin: "'(" + K + "|.)",
      end: "'",
      illegal: "."
    };
    let w = {
      className: "string",
      begin: "\"",
      contains: [{
        begin: K,
        relevance: 0
      }],
      end: "\"[cwd]?"
    };
    let L = {
      className: "string",
      begin: "[rq]\"",
      end: "\"[cwd]?",
      relevance: 5
    };
    let N = {
      className: "string",
      begin: "`",
      end: "`[cwd]?"
    };
    let T = {
      className: "string",
      begin: "x\"[\\da-fA-F\\s\\n\\r]*\"[cwd]?",
      relevance: 10
    };
    let M = {
      className: "string",
      begin: "q\"\\{",
      end: "\\}\""
    };
    let P = {
      className: "meta",
      begin: "^#!",
      end: "$",
      relevance: 5
    };
    let _ = {
      className: "meta",
      begin: "#(line)",
      end: "$",
      relevance: 5
    };
    let b = {
      className: "keyword",
      begin: "@[a-zA-Z_][a-zA-Z_\\d]*"
    };
    let j = A.COMMENT("\\/\\+", "\\+\\/", {
      contains: ["self"],
      relevance: 10
    });
    return {
      name: "D",
      keywords: B,
      contains: [A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, j, T, w, L, N, M, z, H, D, P, _, b]
    };
  }
  m3A.exports = c69;
}