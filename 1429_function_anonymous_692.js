(i88, dYA) => {
  function I79(A) {
    let B = {
      keyword: "if then not for in while do return else elseif break continue switch and or unless when class extends super local import export from using",
      literal: "true false nil",
      built_in: "_G _VERSION assert collectgarbage dofile error getfenv getmetatable ipairs load loadfile loadstring module next pairs pcall print rawequal rawget rawset require select setfenv setmetatable tonumber tostring type unpack xpcall coroutine debug io math os package string table"
    };
    let Q = "[A-Za-z$_][0-9A-Za-z$_]*";
    let Z = {
      className: "subst",
      begin: /#\{/,
      end: /\}/,
      keywords: B
    };
    let G = [A.inherit(A.C_NUMBER_MODE, {
      starts: {
        end: "(\\s*/)?",
        relevance: 0
      }
    }), {
      className: "string",
      variants: [{
        begin: /'/,
        end: /'/,
        contains: [A.BACKSLASH_ESCAPE]
      }, {
        begin: /"/,
        end: /"/,
        contains: [A.BACKSLASH_ESCAPE, Z]
      }]
    }, {
      className: "built_in",
      begin: "@__" + A.IDENT_RE
    }, {
      begin: "@" + A.IDENT_RE
    }, {
      begin: A.IDENT_RE + "\\\\" + A.IDENT_RE
    }];
    Z.contains = G;
    let Y = A.inherit(A.TITLE_MODE, {
      begin: "[A-Za-z$_][0-9A-Za-z$_]*"
    });
    let I = "(\\(.*\\)\\s*)?\\B[-=]>";
    let W = {
      className: "params",
      begin: "\\([^\\(]",
      returnBegin: true,
      contains: [{
        begin: /\(/,
        end: /\)/,
        keywords: B,
        contains: ["self"].concat(G)
      }]
    };
    return {
      name: "MoonScript",
      aliases: ["moon"],
      keywords: B,
      illegal: /\/\*/,
      contains: G.concat([A.COMMENT("--", "$"), {
        className: "function",
        begin: "^\\s*[A-Za-z$_][0-9A-Za-z$_]*\\s*=\\s*" + I,
        end: "[-=]>",
        returnBegin: true,
        contains: [Y, W]
      }, {
        begin: /[\(,:=]\s*/,
        relevance: 0,
        contains: [{
          className: "function",
          begin: I,
          end: "[-=]>",
          returnBegin: true,
          contains: [W]
        }]
      }, {
        className: "class",
        beginKeywords: "class",
        end: "$",
        illegal: /[:="\[\]]/,
        contains: [{
          beginKeywords: "extends",
          endsWithParent: true,
          illegal: /[:="\[\]]/,
          contains: [Y]
        }, Y]
      }, {
        className: "name",
        begin: "[A-Za-z$_][0-9A-Za-z$_]*:",
        end: ":",
        returnBegin: true,
        returnEnd: true,
        relevance: 0
      }])
    };
  }
  dYA.exports = I79;
}