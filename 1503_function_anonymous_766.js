(K38, cJA) => {
  function WZ9(A) {
    let B = {
      className: "string",
      contains: [A.BACKSLASH_ESCAPE],
      variants: [A.inherit(A.APOS_STRING_MODE, {
        illegal: null
      }), A.inherit(A.QUOTE_STRING_MODE, {
        illegal: null
      })]
    };
    let Q = A.UNDERSCORE_TITLE_MODE;
    let Z = {
      variants: [A.BINARY_NUMBER_MODE, A.C_NUMBER_MODE]
    };
    let G = "namespace class interface use extends function return abstract final public protected private static deprecated throw try catch Exception echo empty isset instanceof unset let var new const self require if else elseif switch case default do while loop for continue break likely unlikely __LINE__ __FILE__ __DIR__ __FUNCTION__ __CLASS__ __TRAIT__ __METHOD__ __NAMESPACE__ array boolean float double integer object resource string char long unsigned bool int uint ulong uchar true false null undefined";
    return {
      name: "Zephir",
      aliases: ["zep"],
      keywords: G,
      contains: [A.C_LINE_COMMENT_MODE, A.COMMENT(/\/\*/, /\*\//, {
        contains: [{
          className: "doctag",
          begin: /@[A-Za-z]+/
        }]
      }), {
        className: "string",
        begin: /<<<['"]?\w+['"]?$/,
        end: /^\w+;/,
        contains: [A.BACKSLASH_ESCAPE]
      }, {
        begin: /(::|->)+[a-zA-Z_\x7f-\xff][a-zA-Z0-9_\x7f-\xff]*/
      }, {
        className: "function",
        beginKeywords: "function fn",
        end: /[;{]/,
        excludeEnd: true,
        illegal: /\$|\[|%/,
        contains: [Q, {
          className: "params",
          begin: /\(/,
          end: /\)/,
          keywords: G,
          contains: ["self", A.C_BLOCK_COMMENT_MODE, B, Z]
        }]
      }, {
        className: "class",
        beginKeywords: "class interface",
        end: /\{/,
        excludeEnd: true,
        illegal: /[:($"]/,
        contains: [{
          beginKeywords: "extends implements"
        }, Q]
      }, {
        beginKeywords: "namespace",
        end: /;/,
        illegal: /[.']/,
        contains: [Q]
      }, {
        beginKeywords: "use",
        end: /;/,
        contains: [Q]
      }, {
        begin: /=>/
      }, B, Z]
    };
  }
  cJA.exports = WZ9;
}