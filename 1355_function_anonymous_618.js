(R58, c3A) => {
  function l69(A) {
    if (!A) {
      return null;
    }
    if (typeof A === "string") {
      return A;
    }
    return A.source;
  }
  function p69(...A) {
    return A.map(Q => l69(Q)).join("");
  }
  function i69(A) {
    let B = {
      begin: /<\/?[A-Za-z_]/,
      end: ">",
      subLanguage: "xml",
      relevance: 0
    };
    let Q = {
      begin: "^[-\\*]{3,}",
      end: "$"
    };
    let Z = {
      className: "code",
      variants: [{
        begin: "(`{3,})[^`](.|\\n)*?\\1`*[ ]*"
      }, {
        begin: "(~{3,})[^~](.|\\n)*?\\1~*[ ]*"
      }, {
        begin: "```",
        end: "```+[ ]*$"
      }, {
        begin: "~~~",
        end: "~~~+[ ]*$"
      }, {
        begin: "`.+?`"
      }, {
        begin: "(?=^( {4}|\\t))",
        contains: [{
          begin: "^( {4}|\\t)",
          end: "(\\n)$"
        }],
        relevance: 0
      }]
    };
    let G = {
      className: "bullet",
      begin: "^[ \t]*([*+-]|(\\d+\\.))(?=\\s+)",
      end: "\\s+",
      excludeEnd: true
    };
    let Y = {
      begin: /^\[[^\n]+\]:/,
      returnBegin: true,
      contains: [{
        className: "symbol",
        begin: /\[/,
        end: /\]/,
        excludeBegin: true,
        excludeEnd: true
      }, {
        className: "link",
        begin: /:\s*/,
        end: /$/,
        excludeBegin: true
      }]
    };
    let W = {
      variants: [{
        begin: /\[.+?\]\[.*?\]/,
        relevance: 0
      }, {
        begin: /\[.+?\]\(((data|javascript|mailto):|(?:http|ftp)s?:\/\/).*?\)/,
        relevance: 2
      }, {
        begin: p69(/\[.+?\]\(/, /[A-Za-z][A-Za-z0-9+.-]*/, /:\/\/.*?\)/),
        relevance: 2
      }, {
        begin: /\[.+?\]\([./?&#].*?\)/,
        relevance: 1
      }, {
        begin: /\[.+?\]\(.*?\)/,
        relevance: 0
      }],
      returnBegin: true,
      contains: [{
        className: "string",
        relevance: 0,
        begin: "\\[",
        end: "\\]",
        excludeBegin: true,
        returnEnd: true
      }, {
        className: "link",
        relevance: 0,
        begin: "\\]\\(",
        end: "\\)",
        excludeBegin: true,
        excludeEnd: true
      }, {
        className: "symbol",
        relevance: 0,
        begin: "\\]\\[",
        end: "\\]",
        excludeBegin: true,
        excludeEnd: true
      }]
    };
    let J = {
      className: "strong",
      contains: [],
      variants: [{
        begin: /_{2}/,
        end: /_{2}/
      }, {
        begin: /\*{2}/,
        end: /\*{2}/
      }]
    };
    let X = {
      className: "emphasis",
      contains: [],
      variants: [{
        begin: /\*(?!\*)/,
        end: /\*/
      }, {
        begin: /_(?!_)/,
        end: /_/,
        relevance: 0
      }]
    };
    J.contains.push(X);
    X.contains.push(J);
    let F = [B, W];
    J.contains = J.contains.concat(F);
    X.contains = X.contains.concat(F);
    F = F.concat(J, X);
    return {
      name: "Markdown",
      aliases: ["md", "mkdown", "mkd"],
      contains: [{
        className: "section",
        variants: [{
          begin: "^#{1,6}",
          end: "$",
          contains: F
        }, {
          begin: "(?=^.+?\\n[=-]{2,}$)",
          contains: [{
            begin: "^[=-]*$"
          }, {
            begin: "^",
            end: "\\n",
            contains: F
          }]
        }]
      }, B, G, J, X, {
        className: "quote",
        begin: "^>\\s+",
        contains: F,
        end: "$"
      }, Z, Q, W, Y]
    };
  }
  c3A.exports = i69;
}