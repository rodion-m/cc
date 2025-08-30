d4 => {
  var xP6 = d4 && d4.__importDefault || function (A) {
    if (A && A.__esModule) {
      return A;
    } else {
      return {
        default: A
      };
    }
  };
  Object.defineProperty(d4, "__esModule", {
    value: true
  });
  d4.parse = d4.stringify = d4.toJson = d4.fromJson = d4.DEFAULT_THEME = d4.plain = undefined;
  var yG = xP6(ne2());
  function vP6(A) {
    return A;
  }
  d4.plain = vP6;
  d4.DEFAULT_THEME = {
    keyword: yG.default.blue,
    built_in: yG.default.cyan,
    type: yG.default.cyan.dim,
    literal: yG.default.blue,
    number: yG.default.green,
    regexp: yG.default.red,
    string: yG.default.red,
    subst: d4.plain,
    symbol: d4.plain,
    class: yG.default.blue,
    function: yG.default.yellow,
    title: d4.plain,
    params: d4.plain,
    comment: yG.default.green,
    doctag: yG.default.green,
    meta: yG.default.grey,
    "meta-keyword": d4.plain,
    "meta-string": d4.plain,
    section: d4.plain,
    tag: yG.default.grey,
    name: yG.default.blue,
    "builtin-name": d4.plain,
    attr: yG.default.cyan,
    attribute: d4.plain,
    variable: d4.plain,
    bullet: d4.plain,
    code: d4.plain,
    emphasis: yG.default.italic,
    strong: yG.default.bold,
    formula: d4.plain,
    link: yG.default.underline,
    quote: d4.plain,
    "selector-tag": d4.plain,
    "selector-id": d4.plain,
    "selector-class": d4.plain,
    "selector-attr": d4.plain,
    "selector-pseudo": d4.plain,
    "template-tag": d4.plain,
    "template-variable": d4.plain,
    addition: yG.default.green,
    deletion: yG.default.red,
    default: d4.plain
  };
  function ae2(A) {
    var B = {};
    for (var Q = 0, Z = Object.keys(A); Q < Z.length; Q++) {
      var G = Z[Q];
      var Y = A[G];
      if (Array.isArray(Y)) {
        B[G] = Y.reduce(function (I, W) {
          if (W === "plain") {
            return d4.plain;
          } else {
            return I[W];
          }
        }, yG.default);
      } else {
        B[G] = yG.default[Y];
      }
    }
    return B;
  }
  d4.fromJson = ae2;
  function se2(A) {
    var B = {};
    for (var Q = 0, Z = Object.keys(B); Q < Z.length; Q++) {
      var G = Z[Q];
      var Y = B[G];
      B[G] = Y._styles;
    }
    return B;
  }
  d4.toJson = se2;
  function bP6(A) {
    return JSON.stringify(se2(A));
  }
  d4.stringify = bP6;
  function fP6(A) {
    return ae2(JSON.parse(A));
  }
  d4.parse = fP6;
}