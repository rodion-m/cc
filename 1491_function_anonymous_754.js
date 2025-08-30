(A38, HJA) => {
  function m39(A) {
    var B = {
      className: "params",
      begin: "\\(",
      end: "\\)"
    };
    var Q = "attribute block constant cycle date dump include max min parent random range source template_from_string";
    var Z = {
      beginKeywords: Q,
      keywords: {
        name: Q
      },
      relevance: 0,
      contains: [B]
    };
    var G = {
      begin: /\|[A-Za-z_]+:?/,
      keywords: "abs batch capitalize column convert_encoding date date_modify default escape filter first format inky_to_html inline_css join json_encode keys last length lower map markdown merge nl2br number_format raw reduce replace reverse round slice sort spaceless split striptags title trim upper url_encode",
      contains: [Z]
    };
    var Y = "apply autoescape block deprecated do embed extends filter flush for from if import include macro sandbox set use verbatim with";
    Y = Y + " " + Y.split(" ").map(function (I) {
      return "end" + I;
    }).join(" ");
    return {
      name: "Twig",
      aliases: ["craftcms"],
      case_insensitive: true,
      subLanguage: "xml",
      contains: [A.COMMENT(/\{#/, /#\}/), {
        className: "template-tag",
        begin: /\{%/,
        end: /%\}/,
        contains: [{
          className: "name",
          begin: /\w+/,
          keywords: Y,
          starts: {
            endsWithParent: true,
            contains: [G, Z],
            relevance: 0
          }
        }]
      }, {
        className: "template-variable",
        begin: /\{\{/,
        end: /\}\}/,
        contains: ["self", G, Z]
      }]
    };
  }
  HJA.exports = m39;
}