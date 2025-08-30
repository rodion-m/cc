(f58, VZA) => {
  function Z59(A) {
    let B = A.COMMENT(/\(\*/, /\*\)/);
    let Q = {
      className: "attribute",
      begin: /^[ ]*[a-zA-Z]+([\s_-]+[a-zA-Z]+)*/
    };
    let G = {
      begin: /=/,
      end: /[.;]/,
      contains: [B, {
        className: "meta",
        begin: /\?.*\?/
      }, {
        className: "string",
        variants: [A.APOS_STRING_MODE, A.QUOTE_STRING_MODE, {
          begin: "`",
          end: "`"
        }]
      }]
    };
    return {
      name: "Extended Backus-Naur Form",
      illegal: /\S/,
      contains: [B, Q, G]
    };
  }
  VZA.exports = Z59;
}