(wB7, hAB) => {
  hAB.exports = function A(B, Q, Z) {
    var G = " ";
    var Y = B.level;
    var I = B.dataLevel;
    var W = B.schema[Q];
    var J = B.schemaPath + B.util.getProperty(Q);
    var X = B.errSchemaPath + "/" + Q;
    var F = !B.opts.allErrors;
    var T;
    var V = "data" + (I || "");
    var K = B.opts.$data && W && W.$data;
    var H;
    if (K) {
      G += " var schema" + Y + " = " + B.util.getData(W.$data, I, B.dataPathArr) + "; ";
      H = "schema" + Y;
    } else {
      H = W;
    }
    var z = Q == "maximum";
    var D = z ? "exclusiveMaximum" : "exclusiveMinimum";
    var C = B.schema[D];
    var w = B.opts.$data && C && C.$data;
    var L = z ? "<" : ">";
    var N = z ? ">" : "<";
    var T = undefined;
    if (!K && typeof W != "number" && W !== undefined) {
      throw new Error(Q + " must be number");
    }
    if (!w && C !== undefined && typeof C != "number" && typeof C != "boolean") {
      throw new Error(D + " must be number or boolean");
    }
    if (w) {
      var M = B.util.getData(C.$data, I, B.dataPathArr);
      var P = "exclusive" + Y;
      var _ = "exclType" + Y;
      var b = "exclIsNumber" + Y;
      var j = "op" + Y;
      var l = "' + " + j + " + '";
      G += " var schemaExcl" + Y + " = " + M + "; ";
      M = "schemaExcl" + Y;
      G += " var " + P + "; var " + _ + " = typeof " + M + "; if (" + _ + " != 'boolean' && " + _ + " != 'undefined' && " + _ + " != 'number') { ";
      var T = D;
      var u = u || [];
      u.push(G);
      G = "";
      if (B.createErrors !== false) {
        G += " { keyword: '" + (T || "_exclusiveLimit") + "' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: {} ";
        if (B.opts.messages !== false) {
          G += " , message: '" + D + " should be boolean' ";
        }
        if (B.opts.verbose) {
          G += " , schema: validate.schema" + J + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + V + " ";
        }
        G += " } ";
      } else {
        G += " {} ";
      }
      var o = G;
      G = u.pop();
      if (!B.compositeRule && F) {
        if (B.async) {
          G += " throw new ValidationError([" + o + "]); ";
        } else {
          G += " validate.errors = [" + o + "]; return false; ";
        }
      } else {
        G += " var err = " + o + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
      }
      G += " } else if ( ";
      if (K) {
        G += " (" + H + " !== undefined && typeof " + H + " != 'number') || ";
      }
      G += " " + _ + " == 'number' ? ( (" + P + " = " + H + " === undefined || " + M + " " + L + "= " + H + ") ? " + V + " " + N + "= " + M + " : " + V + " " + N + " " + H + " ) : ( (" + P + " = " + M + " === true) ? " + V + " " + N + "= " + H + " : " + V + " " + N + " " + H + " ) || " + V + " !== " + V + ") { var op" + Y + " = " + P + " ? '" + L + "' : '" + L + "='; ";
      if (W === undefined) {
        T = D;
        X = B.errSchemaPath + "/" + D;
        H = M;
        K = w;
      }
    } else {
      var b = typeof C == "number";
      var l = L;
      if (b && K) {
        var j = "'" + l + "'";
        G += " if ( ";
        if (K) {
          G += " (" + H + " !== undefined && typeof " + H + " != 'number') || ";
        }
        G += " ( " + H + " === undefined || " + C + " " + L + "= " + H + " ? " + V + " " + N + "= " + C + " : " + V + " " + N + " " + H + " ) || " + V + " !== " + V + ") { ";
      } else {
        if (b && W === undefined) {
          P = true;
          T = D;
          X = B.errSchemaPath + "/" + D;
          H = C;
          N += "=";
        } else {
          if (b) {
            H = Math[z ? "min" : "max"](C, W);
          }
          if (C === (b ? H : true)) {
            P = true;
            T = D;
            X = B.errSchemaPath + "/" + D;
            N += "=";
          } else {
            P = false;
            l += "=";
          }
        }
        var j = "'" + l + "'";
        G += " if ( ";
        if (K) {
          G += " (" + H + " !== undefined && typeof " + H + " != 'number') || ";
        }
        G += " " + V + " " + N + " " + H + " || " + V + " !== " + V + ") { ";
      }
    }
    T = T || Q;
    var u = u || [];
    u.push(G);
    G = "";
    if (B.createErrors !== false) {
      G += " { keyword: '" + (T || "_limit") + "' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: { comparison: " + j + ", limit: " + H + ", exclusive: " + P + " } ";
      if (B.opts.messages !== false) {
        G += " , message: 'should be " + l + " ";
        if (K) {
          G += "' + " + H;
        } else {
          G += "" + H + "'";
        }
      }
      if (B.opts.verbose) {
        G += " , schema:  ";
        if (K) {
          G += "validate.schema" + J;
        } else {
          G += "" + W;
        }
        G += "         , parentSchema: validate.schema" + B.schemaPath + " , data: " + V + " ";
      }
      G += " } ";
    } else {
      G += " {} ";
    }
    var o = G;
    G = u.pop();
    if (!B.compositeRule && F) {
      if (B.async) {
        G += " throw new ValidationError([" + o + "]); ";
      } else {
        G += " validate.errors = [" + o + "]; return false; ";
      }
    } else {
      G += " var err = " + o + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
    }
    G += " } ";
    if (F) {
      G += " else { ";
    }
    return G;
  };
}