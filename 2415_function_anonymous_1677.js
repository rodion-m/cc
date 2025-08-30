($B7, bAB) => {
  bAB.exports = function A(B, Q, Z) {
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
    G += "var " + H + " = errors;var " + K + ";";
    if (Array.isArray(W)) {
      var M = B.schema.additionalItems;
      if (M === false) {
        G += " " + K + " = " + V + ".length <= " + W.length + "; ";
        var P = X;
        X = B.errSchemaPath + "/additionalItems";
        G += "  if (!" + K + ") {   ";
        var _ = _ || [];
        _.push(G);
        G = "";
        if (B.createErrors !== false) {
          G += " { keyword: 'additionalItems' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: { limit: " + W.length + " } ";
          if (B.opts.messages !== false) {
            G += " , message: 'should NOT have more than " + W.length + " items' ";
          }
          if (B.opts.verbose) {
            G += " , schema: false , parentSchema: validate.schema" + B.schemaPath + " , data: " + V + " ";
          }
          G += " } ";
        } else {
          G += " {} ";
        }
        var b = G;
        G = _.pop();
        if (!B.compositeRule && F) {
          if (B.async) {
            G += " throw new ValidationError([" + b + "]); ";
          } else {
            G += " validate.errors = [" + b + "]; return false; ";
          }
        } else {
          G += " var err = " + b + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
        }
        G += " } ";
        X = P;
        if (F) {
          D += "}";
          G += " else { ";
        }
      }
      var j = W;
      if (j) {
        var l;
        var u = -1;
        var o = j.length - 1;
        while (u < o) {
          l = j[u += 1];
          if (B.opts.strictKeywords ? typeof l == "object" && Object.keys(l).length > 0 || l === false : B.util.schemaHasRules(l, B.RULES.all)) {
            G += " " + C + " = true; if (" + V + ".length > " + u + ") { ";
            var m = V + "[" + u + "]";
            z.schema = l;
            z.schemaPath = J + "[" + u + "]";
            z.errSchemaPath = X + "/" + u;
            z.errorPath = B.util.getPathExpr(B.errorPath, u, B.opts.jsonPointers, true);
            z.dataPathArr[L] = u;
            var S = B.validate(z);
            z.baseId = T;
            if (B.util.varOccurences(S, N) < 2) {
              G += " " + B.util.varReplace(S, N, m) + " ";
            } else {
              G += " var " + N + " = " + m + "; " + S + " ";
            }
            G += " }  ";
            if (F) {
              G += " if (" + C + ") { ";
              D += "}";
            }
          }
        }
      }
      if (typeof M == "object" && (B.opts.strictKeywords ? typeof M == "object" && Object.keys(M).length > 0 || M === false : B.util.schemaHasRules(M, B.RULES.all))) {
        z.schema = M;
        z.schemaPath = B.schemaPath + ".additionalItems";
        z.errSchemaPath = B.errSchemaPath + "/additionalItems";
        G += " " + C + " = true; if (" + V + ".length > " + W.length + ") {  for (var " + w + " = " + W.length + "; " + w + " < " + V + ".length; " + w + "++) { ";
        z.errorPath = B.util.getPathExpr(B.errorPath, w, B.opts.jsonPointers, true);
        var m = V + "[" + w + "]";
        z.dataPathArr[L] = w;
        var S = B.validate(z);
        z.baseId = T;
        if (B.util.varOccurences(S, N) < 2) {
          G += " " + B.util.varReplace(S, N, m) + " ";
        } else {
          G += " var " + N + " = " + m + "; " + S + " ";
        }
        if (F) {
          G += " if (!" + C + ") break; ";
        }
        G += " } }  ";
        if (F) {
          G += " if (" + C + ") { ";
          D += "}";
        }
      }
    } else if (B.opts.strictKeywords ? typeof W == "object" && Object.keys(W).length > 0 || W === false : B.util.schemaHasRules(W, B.RULES.all)) {
      z.schema = W;
      z.schemaPath = J;
      z.errSchemaPath = X;
      G += "  for (var " + w + " = 0; " + w + " < " + V + ".length; " + w + "++) { ";
      z.errorPath = B.util.getPathExpr(B.errorPath, w, B.opts.jsonPointers, true);
      var m = V + "[" + w + "]";
      z.dataPathArr[L] = w;
      var S = B.validate(z);
      z.baseId = T;
      if (B.util.varOccurences(S, N) < 2) {
        G += " " + B.util.varReplace(S, N, m) + " ";
      } else {
        G += " var " + N + " = " + m + "; " + S + " ";
      }
      if (F) {
        G += " if (!" + C + ") break; ";
      }
      G += " }";
    }
    if (F) {
      G += " " + D + " if (" + H + " == errors) {";
    }
    return G;
  };
}