(f78, MWA) => {
  function F39(A) {
    let Q = {
      className: "string",
      begin: "\\$.{1}"
    };
    let Z = {
      className: "symbol",
      begin: "#" + A.UNDERSCORE_IDENT_RE
    };
    return {
      name: "Smalltalk",
      aliases: ["st"],
      keywords: "self super nil true false thisContext",
      contains: [A.COMMENT("\"", "\""), A.APOS_STRING_MODE, {
        className: "type",
        begin: "\\b[A-Z][A-Za-z0-9_]*",
        relevance: 0
      }, {
        begin: "[a-z][a-zA-Z0-9_]*:",
        relevance: 0
      }, A.C_NUMBER_MODE, Z, Q, {
        begin: "\\|[ ]*[a-z][a-zA-Z0-9_]*([ ]+[a-z][a-zA-Z0-9_]*)*[ ]*\\|",
        returnBegin: true,
        end: /\|/,
        illegal: /\S/,
        contains: [{
          begin: "(\\|[ ]*)?[a-z][a-zA-Z0-9_]*"
        }]
      }, {
        begin: "#\\(",
        end: "\\)",
        contains: [A.APOS_STRING_MODE, Q, A.C_NUMBER_MODE, Z]
      }]
    };
  }
  MWA.exports = F39;
}