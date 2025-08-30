(MB7, dAB) => {
  dAB.exports = function A(B, Q, Z) {
    var G = " ";
    var Y = B.level;
    var I = B.dataLevel;
    var W = B.schema[Q];
    var J = B.schemaPath + B.util.getProperty(Q);
    var X = B.errSchemaPath + "/" + Q;
    var F = !B.opts.allErrors;
    var V = "data" + (I || "");
    var K = B.opts.$data && W && W.$data;
    var H;
    if (K) {
      G += " var schema" + Y + " = " + B.util.getData(W.$data, I, B.dataPathArr) + "; ";
      H = "schema" + Y;
    } else {
      H = W;
    }
    if (!K && typeof W != "number") {
      throw new Error(Q + " must be number");
    }
    G += "var division" + Y + ";if (";
    if (K) {
      G += " " + H + " !== undefined && ( typeof " + H + " != 'number' || ";
    }
    G += " (division" + Y + " = " + V + " / " + H + ", ";
    if (B.opts.multipleOfPrecision) {
      G += " Math.abs(Math.round(division" + Y + ") - division" + Y + ") > 1e-" + B.opts.multipleOfPrecision + " ";
    } else {
      G += " division" + Y + " !== parseInt(division" + Y + ") ";
    }
    G += " ) ";
    if (K) {
      G += "  )  ";
    }
    G += " ) {   ";
    var z = z || [];
    z.push(G);
    G = "";
    if (B.createErrors !== false) {
      G += " { keyword: 'multipleOf' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: { multipleOf: " + H + " } ";
      if (B.opts.messages !== false) {
        G += " , message: 'should be multiple of ";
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
    var D = G;
    G = z.pop();
    if (!B.compositeRule && F) {
      if (B.async) {
        G += " throw new ValidationError([" + D + "]); ";
      } else {
        G += " validate.errors = [" + D + "]; return false; ";
      }
    } else {
      G += " var err = " + D + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
    }
    G += "} ";
    if (F) {
      G += " else { ";
    }
    return G;
  };
}