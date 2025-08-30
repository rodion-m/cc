(B78, IIA) => {
  function D79(A) {
    let B = {
      className: "keyword",
      begin: "\\$(f[asn]|t|vp[rtd]|children)"
    };
    let Q = {
      className: "literal",
      begin: "false|true|PI|undef"
    };
    let Z = {
      className: "number",
      begin: "\\b\\d+(\\.\\d+)?(e-?\\d+)?",
      relevance: 0
    };
    let G = A.inherit(A.QUOTE_STRING_MODE, {
      illegal: null
    });
    let Y = {
      className: "meta",
      keywords: {
        "meta-keyword": "include use"
      },
      begin: "include|use <",
      end: ">"
    };
    let I = {
      className: "params",
      begin: "\\(",
      end: "\\)",
      contains: ["self", Z, G, B, Q]
    };
    let W = {
      begin: "[*!#%]",
      relevance: 0
    };
    let J = {
      className: "function",
      beginKeywords: "module function",
      end: /=|\{/,
      contains: [I, A.UNDERSCORE_TITLE_MODE]
    };
    return {
      name: "OpenSCAD",
      aliases: ["scad"],
      keywords: {
        keyword: "function module include use for intersection_for if else \\%",
        literal: "false true PI undef",
        built_in: "circle square polygon text sphere cube cylinder polyhedron translate rotate scale resize mirror multmatrix color offset hull minkowski union difference intersection abs sign sin cos tan acos asin atan atan2 floor round ceil ln log pow sqrt exp rands min max concat lookup str chr search version version_num norm cross parent_module echo import import_dxf dxf_linear_extrude linear_extrude rotate_extrude surface projection render children dxf_cross dxf_dim let assign"
      },
      contains: [A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, Z, Y, G, B, W, J]
    };
  }
  IIA.exports = D79;
}