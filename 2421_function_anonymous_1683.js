(OB7, lAB) => {
  lAB.exports = function A(B, Q, Z) {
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
    H.level++;
    var z = "valid" + H.level;
    if (B.opts.strictKeywords ? typeof W == "object" && Object.keys(W).length > 0 || W === false : B.util.schemaHasRules(W, B.RULES.all)) {
      H.schema = W;
      H.schemaPath = J;
      H.errSchemaPath = X;
      G += " var " + K + " = errors;  ";
      var D = B.compositeRule;
      B.compositeRule = H.compositeRule = true;
      H.createErrors = false;
      var C;
      if (H.opts.allErrors) {
        C = H.opts.allErrors;
        H.opts.allErrors = false;
      }
      G += " " + B.validate(H) + " ";
      H.createErrors = true;
      if (C) {
        H.opts.allErrors = C;
      }
      B.compositeRule = H.compositeRule = D;
      G += " if (" + z + ") {   ";
      var w = w || [];
      w.push(G);
      G = "";
      if (B.createErrors !== false) {
        G += " { keyword: 'not' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: {} ";
        if (B.opts.messages !== false) {
          G += " , message: 'should NOT be valid' ";
        }
        if (B.opts.verbose) {
          G += " , schema: validate.schema" + J + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + V + " ";
        }
        G += " } ";
      } else {
        G += " {} ";
      }
      var L = G;
      G = w.pop();
      if (!B.compositeRule && F) {
        if (B.async) {
          G += " throw new ValidationError([" + L + "]); ";
        } else {
          G += " validate.errors = [" + L + "]; return false; ";
        }
      } else {
        G += " var err = " + L + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
      }
      G += " } else {  errors = " + K + "; if (vErrors !== null) { if (" + K + ") vErrors.length = " + K + "; else vErrors = null; } ";
      if (B.opts.allErrors) {
        G += " } ";
      }
    } else {
      G += "  var err =   ";
      if (B.createErrors !== false) {
        G += " { keyword: 'not' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: {} ";
        if (B.opts.messages !== false) {
          G += " , message: 'should NOT be valid' ";
        }
        if (B.opts.verbose) {
          G += " , schema: validate.schema" + J + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + V + " ";
        }
        G += " } ";
      } else {
        G += " {} ";
      }
      G += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
      if (F) {
        G += " if (false) { ";
      }
    }
    return G;
  };
}