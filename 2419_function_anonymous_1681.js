(LB7, mAB) => {
  mAB.exports = function A(B, Q, Z) {
    var G = " ";
    var Y = B.level;
    var I = B.dataLevel;
    var W = B.schema[Q];
    var J = B.schemaPath + B.util.getProperty(Q);
    var X = B.errSchemaPath + "/" + Q;
    var F = !B.opts.allErrors;
    var D;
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
    var z = Q == "maxProperties" ? ">" : "<";
    G += "if ( ";
    if (K) {
      G += " (" + H + " !== undefined && typeof " + H + " != 'number') || ";
    }
    G += " Object.keys(" + V + ").length " + z + " " + H + ") { ";
    var D = Q;
    var C = C || [];
    C.push(G);
    G = "";
    if (B.createErrors !== false) {
      G += " { keyword: '" + (D || "_limitProperties") + "' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: { limit: " + H + " } ";
      if (B.opts.messages !== false) {
        G += " , message: 'should NOT have ";
        if (Q == "maxProperties") {
          G += "more";
        } else {
          G += "fewer";
        }
        G += " than ";
        if (K) {
          G += "' + " + H + " + '";
        } else {
          G += "" + W;
        }
        G += " properties' ";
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
    var w = G;
    G = C.pop();
    if (!B.compositeRule && F) {
      if (B.async) {
        G += " throw new ValidationError([" + w + "]); ";
      } else {
        G += " validate.errors = [" + w + "]; return false; ";
      }
    } else {
      G += " var err = " + w + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
    }
    G += "} ";
    if (F) {
      G += " else { ";
    }
    return G;
  };
}