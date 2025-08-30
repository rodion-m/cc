(xB7, F2B) => {
  var X2B = ["multipleOf", "maximum", "exclusiveMaximum", "minimum", "exclusiveMinimum", "maxLength", "minLength", "pattern", "additionalItems", "maxItems", "minItems", "uniqueItems", "maxProperties", "minProperties", "required", "additionalProperties", "enum", "format", "const"];
  F2B.exports = function (A, B) {
    for (var Q = 0; Q < B.length; Q++) {
      A = JSON.parse(JSON.stringify(A));
      var Z = B[Q].split("/");
      var G = A;
      var Y;
      for (Y = 1; Y < Z.length; Y++) {
        G = G[Z[Y]];
      }
      for (Y = 0; Y < X2B.length; Y++) {
        var I = X2B[Y];
        var W = G[I];
        if (W) {
          G[I] = {
            anyOf: [W, {
              $ref: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#"
            }]
          };
        }
      }
    }
    return A;
  };
}