(V58, H3A) => {
  function V69(A) {
    let B = "assembly module package import alias class interface object given value assign void function new of extends satisfies abstracts in out return break continue throw assert dynamic if else switch case for while try catch finally then let this outer super is exists nonempty";
    let Q = "shared abstract formal default actual variable late native deprecated final sealed annotation suppressWarnings small";
    let Z = "doc by license see throws tagged";
    let G = {
      className: "subst",
      excludeBegin: true,
      excludeEnd: true,
      begin: /``/,
      end: /``/,
      keywords: B,
      relevance: 10
    };
    let Y = [{
      className: "string",
      begin: "\"\"\"",
      end: "\"\"\"",
      relevance: 10
    }, {
      className: "string",
      begin: "\"",
      end: "\"",
      contains: [G]
    }, {
      className: "string",
      begin: "'",
      end: "'"
    }, {
      className: "number",
      begin: "#[0-9a-fA-F_]+|\\$[01_]+|[0-9_]+(?:\\.[0-9_](?:[eE][+-]?\\d+)?)?[kMGTPmunpf]?",
      relevance: 0
    }];
    G.contains = Y;
    return {
      name: "Ceylon",
      keywords: {
        keyword: B + " " + Q,
        meta: "doc by license see throws tagged"
      },
      illegal: "\\$[^01]|#[^0-9a-fA-F]",
      contains: [A.C_LINE_COMMENT_MODE, A.COMMENT("/\\*", "\\*/", {
        contains: ["self"]
      }), {
        className: "meta",
        begin: "@[a-z]\\w*(?::\"[^\"]*\")?"
      }].concat(Y)
    };
  }
  H3A.exports = V69;
}