(V88, CGA) => {
  function a59(A) {
    if (!A) {
      return null;
    }
    if (typeof A === "string") {
      return A;
    }
    return A.source;
  }
  function s59(...A) {
    return A.map(Q => a59(Q)).join("");
  }
  function r59(A) {
    let Z = {
      className: "attribute",
      begin: s59("^", /[A-Za-z][A-Za-z0-9-]*/, "(?=\\:\\s)"),
      starts: {
        contains: [{
          className: "punctuation",
          begin: /: /,
          relevance: 0,
          starts: {
            end: "$",
            relevance: 0
          }
        }]
      }
    };
    let G = [Z, {
      begin: "\\n\\n",
      starts: {
        subLanguage: [],
        endsWithParent: true
      }
    }];
    return {
      name: "HTTP",
      aliases: ["https"],
      illegal: /\S/,
      contains: [{
        begin: "^(?=HTTP/(2|1\\.[01]) \\d{3})",
        end: /$/,
        contains: [{
          className: "meta",
          begin: "HTTP/(2|1\\.[01])"
        }, {
          className: "number",
          begin: "\\b\\d{3}\\b"
        }],
        starts: {
          end: /\b\B/,
          illegal: /\S/,
          contains: G
        }
      }, {
        begin: "(?=^[A-Z]+ (.*?) HTTP/(2|1\\.[01])$)",
        end: /$/,
        contains: [{
          className: "string",
          begin: " ",
          end: " ",
          excludeBegin: true,
          excludeEnd: true
        }, {
          className: "meta",
          begin: "HTTP/(2|1\\.[01])"
        }, {
          className: "keyword",
          begin: "[A-Z]+"
        }],
        starts: {
          end: /\b\B/,
          illegal: /\S/,
          contains: G
        }
      }, A.inherit(Z, {
        relevance: 0
      })]
    };
  }
  CGA.exports = r59;
}