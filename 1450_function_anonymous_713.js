(H78, jIA) => {
  function T79(A) {
    let B = {
      begin: /[a-z][A-Za-z0-9_]*/,
      relevance: 0
    };
    let Q = {
      className: "symbol",
      variants: [{
        begin: /[A-Z][a-zA-Z0-9_]*/
      }, {
        begin: /_[A-Za-z0-9_]*/
      }],
      relevance: 0
    };
    let Z = {
      begin: /\(/,
      end: /\)/,
      relevance: 0
    };
    let G = {
      begin: /\[/,
      end: /\]/
    };
    let Y = {
      className: "comment",
      begin: /%/,
      end: /$/,
      contains: [A.PHRASAL_WORDS_MODE]
    };
    let I = {
      className: "string",
      begin: /`/,
      end: /`/,
      contains: [A.BACKSLASH_ESCAPE]
    };
    let W = {
      className: "string",
      begin: /0'(\\'|.)/
    };
    let J = {
      className: "string",
      begin: /0'\\s/
    };
    let F = [B, Q, Z, {
      begin: /:-/
    }, G, Y, A.C_BLOCK_COMMENT_MODE, A.QUOTE_STRING_MODE, A.APOS_STRING_MODE, I, W, J, A.C_NUMBER_MODE];
    Z.contains = F;
    G.contains = F;
    return {
      name: "Prolog",
      contains: F.concat([{
        begin: /\.$/
      }])
    };
  }
  jIA.exports = T79;
}