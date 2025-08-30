(Y88, QGA) => {
  function v59(A) {
    return {
      name: "HAML",
      case_insensitive: true,
      contains: [{
        className: "meta",
        begin: "^!!!( (5|1\\.1|Strict|Frameset|Basic|Mobile|RDFa|XML\\b.*))?$",
        relevance: 10
      }, A.COMMENT("^\\s*(!=#|=#|-#|/).*$", false, {
        relevance: 0
      }), {
        begin: "^\\s*(-|=|!=)(?!#)",
        starts: {
          end: "\\n",
          subLanguage: "ruby"
        }
      }, {
        className: "tag",
        begin: "^\\s*%",
        contains: [{
          className: "selector-tag",
          begin: "\\w+"
        }, {
          className: "selector-id",
          begin: "#[\\w-]+"
        }, {
          className: "selector-class",
          begin: "\\.[\\w-]+"
        }, {
          begin: /\{\s*/,
          end: /\s*\}/,
          contains: [{
            begin: ":\\w+\\s*=>",
            end: ",\\s+",
            returnBegin: true,
            endsWithParent: true,
            contains: [{
              className: "attr",
              begin: ":\\w+"
            }, A.APOS_STRING_MODE, A.QUOTE_STRING_MODE, {
              begin: "\\w+",
              relevance: 0
            }]
          }]
        }, {
          begin: "\\(\\s*",
          end: "\\s*\\)",
          excludeEnd: true,
          contains: [{
            begin: "\\w+\\s*=",
            end: "\\s+",
            returnBegin: true,
            endsWithParent: true,
            contains: [{
              className: "attr",
              begin: "\\w+",
              relevance: 0
            }, A.APOS_STRING_MODE, A.QUOTE_STRING_MODE, {
              begin: "\\w+",
              relevance: 0
            }]
          }]
        }]
      }, {
        begin: "^\\s*[=~]\\s*"
      }, {
        begin: /#\{/,
        starts: {
          end: /\}/,
          subLanguage: "ruby"
        }
      }]
    };
  }
  QGA.exports = v59;
}