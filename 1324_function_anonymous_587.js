(s68, x7A) => {
  function _7A(A) {
    if (!A) {
      return null;
    }
    if (typeof A === "string") {
      return A;
    }
    return A.source;
  }
  function k7A(A) {
    return tf("(?=", A, ")");
  }
  function h49(A) {
    return tf("(", A, ")?");
  }
  function tf(...A) {
    return A.map(Q => _7A(Q)).join("");
  }
  function g49(...A) {
    return "(" + A.map(Q => _7A(Q)).join("|") + ")";
  }
  function u49(A) {
    let B = tf(/[A-Z_]/, h49(/[A-Z0-9_.-]*:/), /[A-Z0-9_.-]*/);
    let Q = /[A-Za-z0-9._:-]+/;
    let Z = {
      className: "symbol",
      begin: /&[a-z]+;|&#[0-9]+;|&#x[a-f0-9]+;/
    };
    let G = {
      begin: /\s/,
      contains: [{
        className: "meta-keyword",
        begin: /#?[a-z_][a-z1-9_-]+/,
        illegal: /\n/
      }]
    };
    let Y = A.inherit(G, {
      begin: /\(/,
      end: /\)/
    });
    let I = A.inherit(A.APOS_STRING_MODE, {
      className: "meta-string"
    });
    let W = A.inherit(A.QUOTE_STRING_MODE, {
      className: "meta-string"
    });
    let J = {
      endsWithParent: true,
      illegal: /</,
      relevance: 0,
      contains: [{
        className: "attr",
        begin: Q,
        relevance: 0
      }, {
        begin: /=\s*/,
        relevance: 0,
        contains: [{
          className: "string",
          endsParent: true,
          variants: [{
            begin: /"/,
            end: /"/,
            contains: [Z]
          }, {
            begin: /'/,
            end: /'/,
            contains: [Z]
          }, {
            begin: /[^\s"'=<>`]+/
          }]
        }]
      }]
    };
    return {
      name: "HTML, XML",
      aliases: ["html", "xhtml", "rss", "atom", "xjb", "xsd", "xsl", "plist", "wsf", "svg"],
      case_insensitive: true,
      contains: [{
        className: "meta",
        begin: /<![a-z]/,
        end: />/,
        relevance: 10,
        contains: [G, W, I, Y, {
          begin: /\[/,
          end: /\]/,
          contains: [{
            className: "meta",
            begin: /<![a-z]/,
            end: />/,
            contains: [G, Y, W, I]
          }]
        }]
      }, A.COMMENT(/<!--/, /-->/, {
        relevance: 10
      }), {
        begin: /<!\[CDATA\[/,
        end: /\]\]>/,
        relevance: 10
      }, Z, {
        className: "meta",
        begin: /<\?xml/,
        end: /\?>/,
        relevance: 10
      }, {
        className: "tag",
        begin: /<style(?=\s|>)/,
        end: />/,
        keywords: {
          name: "style"
        },
        contains: [J],
        starts: {
          end: /<\/style>/,
          returnEnd: true,
          subLanguage: ["css", "xml"]
        }
      }, {
        className: "tag",
        begin: /<script(?=\s|>)/,
        end: />/,
        keywords: {
          name: "script"
        },
        contains: [J],
        starts: {
          end: /<\/script>/,
          returnEnd: true,
          subLanguage: ["javascript", "handlebars", "xml"]
        }
      }, {
        className: "tag",
        begin: /<>|<\/>/
      }, {
        className: "tag",
        begin: tf(/</, k7A(tf(B, g49(/\/>/, />/, /\s/)))),
        end: /\/?>/,
        contains: [{
          className: "name",
          begin: B,
          relevance: 0,
          starts: J
        }]
      }, {
        className: "tag",
        begin: tf(/<\//, k7A(tf(B, />/))),
        contains: [{
          className: "name",
          begin: B,
          relevance: 0
        }, {
          begin: />/,
          relevance: 0,
          endsParent: true
        }]
      }]
    };
  }
  x7A.exports = u49;
}