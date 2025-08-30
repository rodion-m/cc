(z88, MGA) => {
  function NGA(A) {
    if (!A) {
      return null;
    }
    if (typeof A === "string") {
      return A;
    }
    return A.source;
  }
  function e59(A) {
    return LGA("(?=", A, ")");
  }
  function LGA(...A) {
    return A.map(Q => NGA(Q)).join("");
  }
  function A89(...A) {
    return "(" + A.map(Q => NGA(Q)).join("|") + ")";
  }
  function B89(A) {
    let B = {
      className: "number",
      relevance: 0,
      variants: [{
        begin: /([+-]+)?[\d]+_[\d_]+/
      }, {
        begin: A.NUMBER_RE
      }]
    };
    let Q = A.COMMENT();
    Q.variants = [{
      begin: /;/,
      end: /$/
    }, {
      begin: /#/,
      end: /$/
    }];
    let Z = {
      className: "variable",
      variants: [{
        begin: /\$[\w\d"][\w\d_]*/
      }, {
        begin: /\$\{(.*?)\}/
      }]
    };
    let G = {
      className: "literal",
      begin: /\bon|off|true|false|yes|no\b/
    };
    let Y = {
      className: "string",
      contains: [A.BACKSLASH_ESCAPE],
      variants: [{
        begin: "'''",
        end: "'''",
        relevance: 10
      }, {
        begin: "\"\"\"",
        end: "\"\"\"",
        relevance: 10
      }, {
        begin: "\"",
        end: "\""
      }, {
        begin: "'",
        end: "'"
      }]
    };
    let I = {
      begin: /\[/,
      end: /\]/,
      contains: [Q, G, Z, Y, B, "self"],
      relevance: 0
    };
    let F = A89(/[A-Za-z0-9_-]+/, /"(\\"|[^"])*"/, /'[^']*'/);
    let V = LGA(F, "(\\s*\\.\\s*", F, ")*", e59(/\s*=\s*[^#\s]/));
    return {
      name: "TOML, also INI",
      aliases: ["toml"],
      case_insensitive: true,
      illegal: /\S/,
      contains: [Q, {
        className: "section",
        begin: /\[+/,
        end: /\]+/
      }, {
        begin: V,
        className: "attr",
        starts: {
          end: /$/,
          contains: [Q, I, G, Z, Y, B]
        }
      }]
    };
  }
  MGA.exports = B89;
}