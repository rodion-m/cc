(s78, QJA) => {
  function x39(A) {
    var B = "true false yes no null";
    var Q = "[\\w#;/?:@&=+$,.~*'()[\\]]+";
    var Z = {
      className: "attr",
      variants: [{
        begin: "\\w[\\w :\\/.-]*:(?=[ \t]|$)"
      }, {
        begin: "\"\\w[\\w :\\/.-]*\":(?=[ \t]|$)"
      }, {
        begin: "'\\w[\\w :\\/.-]*':(?=[ \t]|$)"
      }]
    };
    var G = {
      className: "template-variable",
      variants: [{
        begin: /\{\{/,
        end: /\}\}/
      }, {
        begin: /%\{/,
        end: /\}/
      }]
    };
    var Y = {
      className: "string",
      relevance: 0,
      variants: [{
        begin: /'/,
        end: /'/
      }, {
        begin: /"/,
        end: /"/
      }, {
        begin: /\S+/
      }],
      contains: [A.BACKSLASH_ESCAPE, G]
    };
    var I = A.inherit(Y, {
      variants: [{
        begin: /'/,
        end: /'/
      }, {
        begin: /"/,
        end: /"/
      }, {
        begin: /[^\s,{}[\]]+/
      }]
    });
    var W = "[0-9]{4}(-[0-9][0-9]){0,2}";
    var J = "([Tt \\t][0-9][0-9]?(:[0-9][0-9]){2})?";
    var X = "(\\.[0-9]*)?";
    var F = "([ \\t])*(Z|[-+][0-9][0-9]?(:[0-9][0-9])?)?";
    var V = {
      className: "number",
      begin: "\\b" + W + J + X + F + "\\b"
    };
    var K = {
      end: ",",
      endsWithParent: true,
      excludeEnd: true,
      keywords: B,
      relevance: 0
    };
    var H = {
      begin: /\{/,
      end: /\}/,
      contains: [K],
      illegal: "\\n",
      relevance: 0
    };
    var z = {
      begin: "\\[",
      end: "\\]",
      contains: [K],
      illegal: "\\n",
      relevance: 0
    };
    var D = [Z, {
      className: "meta",
      begin: "^---\\s*$",
      relevance: 10
    }, {
      className: "string",
      begin: "[\\|>]([1-9]?[+-])?[ ]*\\n( +)[^ ][^\\n]*\\n(\\2[^\\n]+\\n?)*"
    }, {
      begin: "<%[%=-]?",
      end: "[%-]?%>",
      subLanguage: "ruby",
      excludeBegin: true,
      excludeEnd: true,
      relevance: 0
    }, {
      className: "type",
      begin: "!\\w+!" + Q
    }, {
      className: "type",
      begin: "!<" + Q + ">"
    }, {
      className: "type",
      begin: "!" + Q
    }, {
      className: "type",
      begin: "!!" + Q
    }, {
      className: "meta",
      begin: "&" + A.UNDERSCORE_IDENT_RE + "$"
    }, {
      className: "meta",
      begin: "\\*" + A.UNDERSCORE_IDENT_RE + "$"
    }, {
      className: "bullet",
      begin: "-(?=[ ]|$)",
      relevance: 0
    }, A.HASH_COMMENT_MODE, {
      beginKeywords: B,
      keywords: {
        literal: B
      }
    }, V, {
      className: "number",
      begin: A.C_NUMBER_RE + "\\b",
      relevance: 0
    }, H, z, Y];
    var C = [...D];
    C.pop();
    C.push(I);
    K.contains = C;
    return {
      name: "YAML",
      case_insensitive: true,
      aliases: ["yml"],
      contains: D
    };
  }
  QJA.exports = x39;
}