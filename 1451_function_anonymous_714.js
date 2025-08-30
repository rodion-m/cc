(z78, kIA) => {
  function P79(A) {
    var B = "[ \\t\\f]*";
    var Q = "[ \\t\\f]+";
    var Z = B + "[:=]" + B;
    var G = Q;
    var Y = "(" + Z + "|" + G + ")";
    var I = "([^\\\\\\W:= \\t\\f\\n]|\\\\.)+";
    var W = "([^\\\\:= \\t\\f\\n]|\\\\.)+";
    var J = {
      end: Y,
      relevance: 0,
      starts: {
        className: "string",
        end: /$/,
        relevance: 0,
        contains: [{
          begin: "\\\\\\\\"
        }, {
          begin: "\\\\\\n"
        }]
      }
    };
    return {
      name: ".properties",
      case_insensitive: true,
      illegal: /\S/,
      contains: [A.COMMENT("^\\s*[!#]", "$"), {
        returnBegin: true,
        variants: [{
          begin: I + Z,
          relevance: 1
        }, {
          begin: I + G,
          relevance: 0
        }],
        contains: [{
          className: "attr",
          begin: I,
          endsParent: true,
          relevance: 0
        }],
        starts: J
      }, {
        begin: W + Y,
        returnBegin: true,
        relevance: 0,
        contains: [{
          className: "meta",
          begin: W,
          endsParent: true,
          relevance: 0
        }],
        starts: J
      }, {
        className: "attr",
        relevance: 0,
        begin: W + B + "$"
      }]
    };
  }
  kIA.exports = P79;
}