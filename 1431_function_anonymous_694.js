(a88, iYA) => {
  function J79(A) {
    let B = {
      className: "variable",
      variants: [{
        begin: /\$\d+/
      }, {
        begin: /\$\{/,
        end: /\}/
      }, {
        begin: /[$@]/ + A.UNDERSCORE_IDENT_RE
      }]
    };
    let Q = {
      endsWithParent: true,
      keywords: {
        $pattern: "[a-z/_]+",
        literal: "on off yes no true false none blocked debug info notice warn error crit select break last permanent redirect kqueue rtsig epoll poll /dev/poll"
      },
      relevance: 0,
      illegal: "=>",
      contains: [A.HASH_COMMENT_MODE, {
        className: "string",
        contains: [A.BACKSLASH_ESCAPE, B],
        variants: [{
          begin: /"/,
          end: /"/
        }, {
          begin: /'/,
          end: /'/
        }]
      }, {
        begin: "([a-z]+):/",
        end: "\\s",
        endsWithParent: true,
        excludeEnd: true,
        contains: [B]
      }, {
        className: "regexp",
        contains: [A.BACKSLASH_ESCAPE, B],
        variants: [{
          begin: "\\s\\^",
          end: "\\s|\\{|;",
          returnEnd: true
        }, {
          begin: "~\\*?\\s+",
          end: "\\s|\\{|;",
          returnEnd: true
        }, {
          begin: "\\*(\\.[a-z\\-]+)+"
        }, {
          begin: "([a-z\\-]+\\.)+\\*"
        }]
      }, {
        className: "number",
        begin: "\\b\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}(:\\d{1,5})?\\b"
      }, {
        className: "number",
        begin: "\\b\\d+[kKmMgGdshdwy]*\\b",
        relevance: 0
      }, B]
    };
    return {
      name: "Nginx config",
      aliases: ["nginxconf"],
      contains: [A.HASH_COMMENT_MODE, {
        begin: A.UNDERSCORE_IDENT_RE + "\\s+\\{",
        returnBegin: true,
        end: /\{/,
        contains: [{
          className: "section",
          begin: A.UNDERSCORE_IDENT_RE
        }],
        relevance: 0
      }, {
        begin: A.UNDERSCORE_IDENT_RE + "\\s",
        end: ";|\\{",
        returnBegin: true,
        contains: [{
          className: "attribute",
          begin: A.UNDERSCORE_IDENT_RE,
          starts: Q
        }],
        relevance: 0
      }],
      illegal: "[^\\s\\}]"
    };
  }
  iYA.exports = J79;
}