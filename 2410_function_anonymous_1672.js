(zB7, RAB) => {
  RAB.exports = function A(B, Q, Z) {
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
    var w = "i" + Y;
    var L = z.dataLevel = B.dataLevel + 1;
    var N = "data" + L;
    var T = B.baseId;
    var M = B.opts.strictKeywords ? typeof W == "object" && Object.keys(W).length > 0 || W === false : B.util.schemaHasRules(W, B.RULES.all);
    G += "var " + H + " = errors;var " + K + ";";
    if (M) {
      var P = B.compositeRule;
      B.compositeRule = z.compositeRule = true;
      z.schema = W;
      z.schemaPath = J;
      z.errSchemaPath = X;
      G += " var " + C + " = false; for (var " + w + " = 0; " + w + " < " + V + ".length; " + w + "++) { ";
      z.errorPath = B.util.getPathExpr(B.errorPath, w, B.opts.jsonPointers, true);
      var _ = V + "[" + w + "]";
      z.dataPathArr[L] = w;
      var b = B.validate(z);
      z.baseId = T;
      if (B.util.varOccurences(b, N) < 2) {
        G += " " + B.util.varReplace(b, N, _) + " ";
      } else {
        G += " var " + N + " = " + _ + "; " + b + " ";
      }
      G += " if (" + C + ") break; }  ";
      B.compositeRule = z.compositeRule = P;
      G += " " + D + " if (!" + C + ") {";
    } else {
      G += " if (" + V + ".length == 0) {";
    }
    var j = j || [];
    j.push(G);
    G = "";
    if (B.createErrors !== false) {
      G += " { keyword: 'contains' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: {} ";
      if (B.opts.messages !== false) {
        G += " , message: 'should contain a valid item' ";
      }
      if (B.opts.verbose) {
        G += " , schema: validate.schema" + J + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + V + " ";
      }
      G += " } ";
    } else {
      G += " {} ";
    }
    var l = G;
    G = j.pop();
    if (!B.compositeRule && F) {
      if (B.async) {
        G += " throw new ValidationError([" + l + "]); ";
      } else {
        G += " validate.errors = [" + l + "]; return false; ";
      }
    } else {
      G += " var err = " + l + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
    }
    G += " } else { ";
    if (M) {
      G += "  errors = " + H + "; if (vErrors !== null) { if (" + H + ") vErrors.length = " + H + "; else vErrors = null; } ";
    }
    if (B.opts.allErrors) {
      G += " } ";
    }
    return G;
  };
}