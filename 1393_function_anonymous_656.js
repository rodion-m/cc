(F88, zGA) => {
  function HGA(A) {
    if (!A) {
      return null;
    }
    if (typeof A === "string") {
      return A;
    }
    return A.source;
  }
  function c59(A) {
    return yQ1("(", A, ")*");
  }
  function l59(A) {
    return yQ1("(", A, ")?");
  }
  function yQ1(...A) {
    return A.map(Q => HGA(Q)).join("");
  }
  function p59(...A) {
    return "(" + A.map(Q => HGA(Q)).join("|") + ")";
  }
  function i59(A) {
    let B = {
      "builtin-name": ["action", "bindattr", "collection", "component", "concat", "debugger", "each", "each-in", "get", "hash", "if", "in", "input", "link-to", "loc", "log", "lookup", "mut", "outlet", "partial", "query-params", "render", "template", "textarea", "unbound", "unless", "view", "with", "yield"]
    };
    let Q = {
      literal: ["true", "false", "undefined", "null"]
    };
    let Z = /""|"[^"]+"/;
    let G = /''|'[^']+'/;
    let Y = /\[\]|\[[^\]]+\]/;
    let I = /[^\s!"#%&'()*+,.\/;<=>@\[\\\]^`{|}~]+/;
    let W = /(\.|\/)/;
    let J = p59(Z, G, Y, I);
    let X = yQ1(l59(/\.|\.\/|\//), J, c59(yQ1(W, J)));
    let F = yQ1("(", Y, "|", I, ")(?==)");
    let V = {
      begin: X,
      lexemes: /[\w.\/]+/
    };
    let K = A.inherit(V, {
      keywords: Q
    });
    let H = {
      begin: /\(/,
      end: /\)/
    };
    let z = {
      className: "attr",
      begin: F,
      relevance: 0,
      starts: {
        begin: /=/,
        end: /=/,
        starts: {
          contains: [A.NUMBER_MODE, A.QUOTE_STRING_MODE, A.APOS_STRING_MODE, K, H]
        }
      }
    };
    let D = {
      begin: /as\s+\|/,
      keywords: {
        keyword: "as"
      },
      end: /\|/,
      contains: [{
        begin: /\w+/
      }]
    };
    let C = {
      contains: [A.NUMBER_MODE, A.QUOTE_STRING_MODE, A.APOS_STRING_MODE, D, z, K, H],
      returnEnd: true
    };
    let w = A.inherit(V, {
      className: "name",
      keywords: B,
      starts: A.inherit(C, {
        end: /\)/
      })
    });
    H.contains = [w];
    let L = A.inherit(V, {
      keywords: B,
      className: "name",
      starts: A.inherit(C, {
        end: /\}\}/
      })
    });
    let N = A.inherit(V, {
      keywords: B,
      className: "name"
    });
    let T = A.inherit(V, {
      className: "name",
      keywords: B,
      starts: A.inherit(C, {
        end: /\}\}/
      })
    });
    return {
      name: "Handlebars",
      aliases: ["hbs", "html.hbs", "html.handlebars", "htmlbars"],
      case_insensitive: true,
      subLanguage: "xml",
      contains: [{
        begin: /\\\{\{/,
        skip: true
      }, {
        begin: /\\\\(?=\{\{)/,
        skip: true
      }, A.COMMENT(/\{\{!--/, /--\}\}/), A.COMMENT(/\{\{!/, /\}\}/), {
        className: "template-tag",
        begin: /\{\{\{\{(?!\/)/,
        end: /\}\}\}\}/,
        contains: [L],
        starts: {
          end: /\{\{\{\{\//,
          returnEnd: true,
          subLanguage: "xml"
        }
      }, {
        className: "template-tag",
        begin: /\{\{\{\{\//,
        end: /\}\}\}\}/,
        contains: [N]
      }, {
        className: "template-tag",
        begin: /\{\{#/,
        end: /\}\}/,
        contains: [L]
      }, {
        className: "template-tag",
        begin: /\{\{(?=else\}\})/,
        end: /\}\}/,
        keywords: "else"
      }, {
        className: "template-tag",
        begin: /\{\{(?=else if)/,
        end: /\}\}/,
        keywords: "else if"
      }, {
        className: "template-tag",
        begin: /\{\{\//,
        end: /\}\}/,
        contains: [N]
      }, {
        className: "template-variable",
        begin: /\{\{\{/,
        end: /\}\}\}/,
        contains: [T]
      }, {
        className: "template-variable",
        begin: /\{\{/,
        end: /\}\}/,
        contains: [T]
      }]
    };
  }
  function n59(A) {
    let B = i59(A);
    B.name = "HTMLbars";
    if (A.getLanguage("handlebars")) {
      B.disableAutodetect = true;
    }
    return B;
  }
  zGA.exports = n59;
}