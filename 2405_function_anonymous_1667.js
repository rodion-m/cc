(XB7, CAB) => {
  CAB.exports = function A(B, Q, Z) {
    var G = " ";
    var Y = B.level;
    var I = B.dataLevel;
    var W = B.schema[Q];
    var J = B.errSchemaPath + "/" + Q;
    var X = !B.opts.allErrors;
    var F = "data" + (I || "");
    var V = "valid" + Y;
    var K;
    var H;
    if (W == "#" || W == "#/") {
      if (B.isRoot) {
        K = B.async;
        H = "validate";
      } else {
        K = B.root.schema.$async === true;
        H = "root.refVal[0]";
      }
    } else {
      var z = B.resolveRef(B.baseId, W, B.isRoot);
      if (z === undefined) {
        var D = B.MissingRefError.message(B.baseId, W);
        if (B.opts.missingRefs == "fail") {
          B.logger.error(D);
          var C = C || [];
          C.push(G);
          G = "";
          if (B.createErrors !== false) {
            G += " { keyword: '$ref' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(J) + " , params: { ref: '" + B.util.escapeQuotes(W) + "' } ";
            if (B.opts.messages !== false) {
              G += " , message: 'can\\'t resolve reference " + B.util.escapeQuotes(W) + "' ";
            }
            if (B.opts.verbose) {
              G += " , schema: " + B.util.toQuotedString(W) + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + F + " ";
            }
            G += " } ";
          } else {
            G += " {} ";
          }
          var w = G;
          G = C.pop();
          if (!B.compositeRule && X) {
            if (B.async) {
              G += " throw new ValidationError([" + w + "]); ";
            } else {
              G += " validate.errors = [" + w + "]; return false; ";
            }
          } else {
            G += " var err = " + w + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
          }
          if (X) {
            G += " if (false) { ";
          }
        } else if (B.opts.missingRefs == "ignore") {
          B.logger.warn(D);
          if (X) {
            G += " if (true) { ";
          }
        } else {
          throw new B.MissingRefError(B.baseId, W, D);
        }
      } else if (z.inline) {
        var L = B.util.copy(B);
        L.level++;
        var N = "valid" + L.level;
        L.schema = z.schema;
        L.schemaPath = "";
        L.errSchemaPath = W;
        var T = B.validate(L).replace(/validate\.schema/g, z.code);
        G += " " + T + " ";
        if (X) {
          G += " if (" + N + ") { ";
        }
      } else {
        K = z.$async === true || B.async && z.$async !== false;
        H = z.code;
      }
    }
    if (H) {
      var C = C || [];
      C.push(G);
      G = "";
      if (B.opts.passContext) {
        G += " " + H + ".call(this, ";
      } else {
        G += " " + H + "( ";
      }
      G += " " + F + ", (dataPath || '')";
      if (B.errorPath != "\"\"") {
        G += " + " + B.errorPath;
      }
      var M = I ? "data" + (I - 1 || "") : "parentData";
      var P = I ? B.dataPathArr[I] : "parentDataProperty";
      G += " , " + M + " , " + P + ", rootData)  ";
      var _ = G;
      G = C.pop();
      if (K) {
        if (!B.async) {
          throw new Error("async schema referenced by sync schema");
        }
        if (X) {
          G += " var " + V + "; ";
        }
        G += " try { await " + _ + "; ";
        if (X) {
          G += " " + V + " = true; ";
        }
        G += " } catch (e) { if (!(e instanceof ValidationError)) throw e; if (vErrors === null) vErrors = e.errors; else vErrors = vErrors.concat(e.errors); errors = vErrors.length; ";
        if (X) {
          G += " " + V + " = false; ";
        }
        G += " } ";
        if (X) {
          G += " if (" + V + ") { ";
        }
      } else {
        G += " if (!" + _ + ") { if (vErrors === null) vErrors = " + H + ".errors; else vErrors = vErrors.concat(" + H + ".errors); errors = vErrors.length; } ";
        if (X) {
          G += " else { ";
        }
      }
    }
    return G;
  };
}