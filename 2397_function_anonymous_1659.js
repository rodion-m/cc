(BB7, m0B) => {
  var kx = m0B.exports = function (A, B, Q) {
    if (typeof B == "function") {
      Q = B;
      B = {};
    }
    Q = B.cb || Q;
    var Z = typeof Q == "function" ? Q : Q.pre || function () {};
    var G = Q.post || function () {};
    ly1(B, Z, G, A, "", A);
  };
  kx.keywords = {
    additionalItems: true,
    items: true,
    contains: true,
    additionalProperties: true,
    propertyNames: true,
    not: true
  };
  kx.arrayKeywords = {
    items: true,
    allOf: true,
    anyOf: true,
    oneOf: true
  };
  kx.propsKeywords = {
    definitions: true,
    properties: true,
    patternProperties: true,
    dependencies: true
  };
  kx.skipKeywords = {
    default: true,
    enum: true,
    const: true,
    required: true,
    maximum: true,
    minimum: true,
    exclusiveMaximum: true,
    exclusiveMinimum: true,
    multipleOf: true,
    maxLength: true,
    minLength: true,
    pattern: true,
    format: true,
    maxItems: true,
    minItems: true,
    uniqueItems: true,
    maxProperties: true,
    minProperties: true
  };
  function ly1(A, B, Q, Z, G, Y, I, W, J, X) {
    if (Z && typeof Z == "object" && !Array.isArray(Z)) {
      B(Z, G, Y, I, W, J, X);
      for (var F in Z) {
        var V = Z[F];
        if (Array.isArray(V)) {
          if (F in kx.arrayKeywords) {
            for (var K = 0; K < V.length; K++) {
              ly1(A, B, Q, V[K], G + "/" + F + "/" + K, Y, G, F, Z, K);
            }
          }
        } else if (F in kx.propsKeywords) {
          if (V && typeof V == "object") {
            for (var H in V) {
              ly1(A, B, Q, V[H], G + "/" + F + "/" + oy6(H), Y, G, F, Z, H);
            }
          }
        } else if (F in kx.keywords || A.allKeys && !(F in kx.skipKeywords)) {
          ly1(A, B, Q, V, G + "/" + F, Y, G, F, Z);
        }
      }
      Q(Z, G, Y, I, W, J, X);
    }
  }
  function oy6(A) {
    return A.replace(/~/g, "~0").replace(/\//g, "~1");
  }
}