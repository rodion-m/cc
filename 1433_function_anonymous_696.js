(r88, rYA) => {
  function F79(A) {
    let B = {
      keyword: "rec with let in inherit assert if else then",
      literal: "true false or and null",
      built_in: "import abort baseNameOf dirOf isNull builtins map removeAttrs throw toString derivation"
    };
    let Q = {
      className: "subst",
      begin: /\$\{/,
      end: /\}/,
      keywords: B
    };
    let Z = {
      begin: /[a-zA-Z0-9-_]+(\s*=)/,
      returnBegin: true,
      relevance: 0,
      contains: [{
        className: "attr",
        begin: /\S+/
      }]
    };
    let G = {
      className: "string",
      contains: [Q],
      variants: [{
        begin: "''",
        end: "''"
      }, {
        begin: "\"",
        end: "\""
      }]
    };
    let Y = [A.NUMBER_MODE, A.HASH_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, G, Z];
    Q.contains = Y;
    return {
      name: "Nix",
      aliases: ["nixos"],
      keywords: B,
      contains: Y
    };
  }
  rYA.exports = F79;
}