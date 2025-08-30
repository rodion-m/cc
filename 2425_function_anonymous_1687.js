(SB7, tAB) => {
  tAB.exports = function A(B, Q, Z) {
    var G = " ";
    var Y = B.level;
    var I = B.dataLevel;
    var W = B.schema[Q];
    var J = B.schemaPath + B.util.getProperty(Q);
    var X = B.errSchemaPath + "/" + Q;
    var F = !B.opts.allErrors;
    var V = "data" + (I || "");
    var K = "errs__" + Y;
    var H = B.util.copy(B);
    var z = "";
    H.level++;
    var D = "valid" + H.level;
    G += "var " + K + " = errors;";
    if (B.opts.strictKeywords ? typeof W == "object" && Object.keys(W).length > 0 || W === false : B.util.schemaHasRules(W, B.RULES.all)) {
      H.schema = W;
      H.schemaPath = J;
      H.errSchemaPath = X;
      var C = "key" + Y;
      var w = "idx" + Y;
      var L = "i" + Y;
      var N = "' + " + C + " + '";
      var T = H.dataLevel = B.dataLevel + 1;
      var M = "data" + T;
      var P = "dataProperties" + Y;
      var _ = B.opts.ownProperties;
      var b = B.baseId;
      if (_) {
        G += " var " + P + " = undefined; ";
      }
      if (_) {
        G += " " + P + " = " + P + " || Object.keys(" + V + "); for (var " + w + "=0; " + w + "<" + P + ".length; " + w + "++) { var " + C + " = " + P + "[" + w + "]; ";
      } else {
        G += " for (var " + C + " in " + V + ") { ";
      }
      G += " var startErrs" + Y + " = errors; ";
      var j = C;
      var l = B.compositeRule;
      B.compositeRule = H.compositeRule = true;
      var u = B.validate(H);
      H.baseId = b;
      if (B.util.varOccurences(u, M) < 2) {
        G += " " + B.util.varReplace(u, M, j) + " ";
      } else {
        G += " var " + M + " = " + j + "; " + u + " ";
      }
      B.compositeRule = H.compositeRule = l;
      G += " if (!" + D + ") { for (var " + L + "=startErrs" + Y + "; " + L + "<errors; " + L + "++) { vErrors[" + L + "].propertyName = " + C + "; }   var err =   ";
      if (B.createErrors !== false) {
        G += " { keyword: 'propertyNames' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: { propertyName: '" + N + "' } ";
        if (B.opts.messages !== false) {
          G += " , message: 'property name \\'" + N + "\\' is invalid' ";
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
      if (F) {
        G += " break; ";
      }
      G += " } }";
    }
    if (F) {
      G += " " + z + " if (" + K + " == errors) {";
    }
    return G;
  };
}