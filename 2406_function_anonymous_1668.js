(FB7, EAB) => {
  EAB.exports = function A(B, Q, Z) {
    var G = " ";
    var Y = B.schema[Q];
    var I = B.schemaPath + B.util.getProperty(Q);
    var W = B.errSchemaPath + "/" + Q;
    var J = !B.opts.allErrors;
    var X = B.util.copy(B);
    var F = "";
    X.level++;
    var V = "valid" + X.level;
    var K = X.baseId;
    var H = true;
    var z = Y;
    if (z) {
      var D;
      var C = -1;
      var w = z.length - 1;
      while (C < w) {
        D = z[C += 1];
        if (B.opts.strictKeywords ? typeof D == "object" && Object.keys(D).length > 0 || D === false : B.util.schemaHasRules(D, B.RULES.all)) {
          H = false;
          X.schema = D;
          X.schemaPath = I + "[" + C + "]";
          X.errSchemaPath = W + "/" + C;
          G += "  " + B.validate(X) + " ";
          X.baseId = K;
          if (J) {
            G += " if (" + V + ") { ";
            F += "}";
          }
        }
      }
    }
    if (J) {
      if (H) {
        G += " if (true) { ";
      } else {
        G += " " + F.slice(0, -1) + " ";
      }
    }
    return G;
  };
}