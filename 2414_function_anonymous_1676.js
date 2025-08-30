(EB7, xAB) => {
  xAB.exports = function A(B, Q, Z) {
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
    z.level++;
    var D = "valid" + z.level;
    var C = B.schema.then;
    var w = B.schema.else;
    var L = C !== undefined && (B.opts.strictKeywords ? typeof C == "object" && Object.keys(C).length > 0 || C === false : B.util.schemaHasRules(C, B.RULES.all));
    var N = w !== undefined && (B.opts.strictKeywords ? typeof w == "object" && Object.keys(w).length > 0 || w === false : B.util.schemaHasRules(w, B.RULES.all));
    var T = z.baseId;
    if (L || N) {
      var M;
      z.createErrors = false;
      z.schema = W;
      z.schemaPath = J;
      z.errSchemaPath = X;
      G += " var " + H + " = errors; var " + K + " = true;  ";
      var P = B.compositeRule;
      B.compositeRule = z.compositeRule = true;
      G += "  " + B.validate(z) + " ";
      z.baseId = T;
      z.createErrors = true;
      G += "  errors = " + H + "; if (vErrors !== null) { if (" + H + ") vErrors.length = " + H + "; else vErrors = null; }  ";
      B.compositeRule = z.compositeRule = P;
      if (L) {
        G += " if (" + D + ") {  ";
        z.schema = B.schema.then;
        z.schemaPath = B.schemaPath + ".then";
        z.errSchemaPath = B.errSchemaPath + "/then";
        G += "  " + B.validate(z) + " ";
        z.baseId = T;
        G += " " + K + " = " + D + "; ";
        if (L && N) {
          M = "ifClause" + Y;
          G += " var " + M + " = 'then'; ";
        } else {
          M = "'then'";
        }
        G += " } ";
        if (N) {
          G += " else { ";
        }
      } else {
        G += " if (!" + D + ") { ";
      }
      if (N) {
        z.schema = B.schema.else;
        z.schemaPath = B.schemaPath + ".else";
        z.errSchemaPath = B.errSchemaPath + "/else";
        G += "  " + B.validate(z) + " ";
        z.baseId = T;
        G += " " + K + " = " + D + "; ";
        if (L && N) {
          M = "ifClause" + Y;
          G += " var " + M + " = 'else'; ";
        } else {
          M = "'else'";
        }
        G += " } ";
      }
      G += " if (!" + K + ") {   var err =   ";
      if (B.createErrors !== false) {
        G += " { keyword: 'if' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: { failingKeyword: " + M + " } ";
        if (B.opts.messages !== false) {
          G += ` , message: 'should match "' + ${M} + '" schema' `;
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
      G += " }   ";
      if (F) {
        G += " else { ";
      }
    } else if (F) {
      G += " if (true) { ";
    }
    return G;
  };
}