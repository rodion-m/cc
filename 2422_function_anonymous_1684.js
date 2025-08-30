(RB7, iAB) => {
  iAB.exports = function A(B, Q, Z) {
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
    var w = z.baseId;
    var L = "prevValid" + Y;
    var N = "passingSchemas" + Y;
    G += "var " + H + " = errors , " + L + " = false , " + K + " = false , " + N + " = null; ";
    var T = B.compositeRule;
    B.compositeRule = z.compositeRule = true;
    var M = W;
    if (M) {
      var P;
      var _ = -1;
      var b = M.length - 1;
      while (_ < b) {
        P = M[_ += 1];
        if (B.opts.strictKeywords ? typeof P == "object" && Object.keys(P).length > 0 || P === false : B.util.schemaHasRules(P, B.RULES.all)) {
          z.schema = P;
          z.schemaPath = J + "[" + _ + "]";
          z.errSchemaPath = X + "/" + _;
          G += "  " + B.validate(z) + " ";
          z.baseId = w;
        } else {
          G += " var " + C + " = true; ";
        }
        if (_) {
          G += " if (" + C + " && " + L + ") { " + K + " = false; " + N + " = [" + N + ", " + _ + "]; } else { ";
          D += "}";
        }
        G += " if (" + C + ") { " + K + " = " + L + " = true; " + N + " = " + _ + "; }";
      }
    }
    B.compositeRule = z.compositeRule = T;
    G += "" + D + "if (!" + K + ") {   var err =   ";
    if (B.createErrors !== false) {
      G += " { keyword: 'oneOf' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: { passingSchemas: " + N + " } ";
      if (B.opts.messages !== false) {
        G += " , message: 'should match exactly one schema in oneOf' ";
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
    G += "} else {  errors = " + H + "; if (vErrors !== null) { if (" + H + ") vErrors.length = " + H + "; else vErrors = null; }";
    if (B.opts.allErrors) {
      G += " } ";
    }
    return G;
  };
}