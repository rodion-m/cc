(VB7, wAB) => {
  wAB.exports = function A(B, Q, Z) {
    var G = " ";
    var Y = B.level;
    var I = B.dataLevel;
    var W = B.schema[Q];
    var J = B.schemaPath + B.util.getProperty(Q);
    var X = B.errSchemaPath + "/" + Q;
    var F = !B.opts.allErrors;
    var V = "data" + (I || "");
    var K = "valid" + Y;
    var H = "errs__" + Y;
    var z = B.util.copy(B);
    var D = "";
    z.level++;
    var C = "valid" + z.level;
    var w = W.every(function (b) {
      if (B.opts.strictKeywords) {
        return typeof b == "object" && Object.keys(b).length > 0 || b === false;
      } else {
        return B.util.schemaHasRules(b, B.RULES.all);
      }
    });
    if (w) {
      var L = z.baseId;
      G += " var " + H + " = errors; var " + K + " = false;  ";
      var N = B.compositeRule;
      B.compositeRule = z.compositeRule = true;
      var T = W;
      if (T) {
        var M;
        var P = -1;
        var _ = T.length - 1;
        while (P < _) {
          M = T[P += 1];
          z.schema = M;
          z.schemaPath = J + "[" + P + "]";
          z.errSchemaPath = X + "/" + P;
          G += "  " + B.validate(z) + " ";
          z.baseId = L;
          G += " " + K + " = " + K + " || " + C + "; if (!" + K + ") { ";
          D += "}";
        }
      }
      B.compositeRule = z.compositeRule = N;
      G += " " + D + " if (!" + K + ") {   var err =   ";
      if (B.createErrors !== false) {
        G += " { keyword: 'anyOf' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: {} ";
        if (B.opts.messages !== false) {
          G += " , message: 'should match some schema in anyOf' ";
        }
        if (B.opts.verbose) {
          G += " , schema: validate.schema" + J + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + V + " ";
        }
        G += " } ";
      } else {
        G += " {} ";
      }
      G += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
      if (!B.compositeRule && F) {
        if (B.async) {
          G += " throw new ValidationError(vErrors); ";
        } else {
          G += " validate.errors = vErrors; return false; ";
        }
      }
      G += " } else {  errors = " + H + "; if (vErrors !== null) { if (" + H + ") vErrors.length = " + H + "; else vErrors = null; } ";
      if (B.opts.allErrors) {
        G += " } ";
      }
    } else if (F) {
      G += " if (true) { ";
    }
    return G;
  };
}