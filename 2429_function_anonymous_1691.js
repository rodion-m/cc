(_B7, W2B) => {
  var I2B = Y2B();
  var ID0 = Qm().toHash;
  W2B.exports = function A() {
    var B = [{
      type: "number",
      rules: [{
        maximum: ["exclusiveMaximum"]
      }, {
        minimum: ["exclusiveMinimum"]
      }, "multipleOf", "format"]
    }, {
      type: "string",
      rules: ["maxLength", "minLength", "pattern", "format"]
    }, {
      type: "array",
      rules: ["maxItems", "minItems", "items", "contains", "uniqueItems"]
    }, {
      type: "object",
      rules: ["maxProperties", "minProperties", "required", "dependencies", "propertyNames", {
        properties: ["additionalProperties", "patternProperties"]
      }]
    }, {
      rules: ["$ref", "const", "enum", "not", "anyOf", "oneOf", "allOf", "if"]
    }];
    var Q = ["type", "$comment"];
    var Z = ["$schema", "$id", "id", "$data", "$async", "title", "description", "default", "definitions", "examples", "readOnly", "writeOnly", "contentMediaType", "contentEncoding", "additionalItems", "then", "else"];
    var G = ["number", "integer", "string", "array", "object", "boolean", "null"];
    B.all = ID0(Q);
    B.types = ID0(G);
    B.forEach(function (Y) {
      Y.rules = Y.rules.map(function (I) {
        var W;
        if (typeof I == "object") {
          var J = Object.keys(I)[0];
          W = I[J];
          I = J;
          W.forEach(function (F) {
            Q.push(F);
            B.all[F] = true;
          });
        }
        Q.push(I);
        var X = B.all[I] = {
          keyword: I,
          code: I2B[I],
          implements: W
        };
        return X;
      });
      B.all.$comment = {
        keyword: "$comment",
        code: I2B.$comment
      };
      if (Y.type) {
        B.types[Y.type] = Y;
      }
    });
    B.keywords = ID0(Q.concat(Z));
    B.custom = {};
    return B;
  };
}