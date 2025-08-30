(CB7, jAB) => {
  jAB.exports = function A(B, Q, Z) {
    var G = " ";
    var Y = B.level;
    var I = B.dataLevel;
    var W = B.schema[Q];
    var J = B.schemaPath + B.util.getProperty(Q);
    var X = B.errSchemaPath + "/" + Q;
    var F = !B.opts.allErrors;
    var V = "data" + (I || "");
    var K = "valid" + Y;
    var H = B.opts.$data && W && W.$data;
    var z;
    if (H) {
      G += " var schema" + Y + " = " + B.util.getData(W.$data, I, B.dataPathArr) + "; ";
      z = "schema" + Y;
    } else {
      z = W;
    }
    var D = "i" + Y;
    var C = "schema" + Y;
    if (!H) {
      G += " var " + C + " = validate.schema" + J + ";";
    }
    G += "var " + K + ";";
    if (H) {
      G += " if (schema" + Y + " === undefined) " + K + " = true; else if (!Array.isArray(schema" + Y + ")) " + K + " = false; else {";
    }
    G += "" + K + " = false;for (var " + D + "=0; " + D + "<" + C + ".length; " + D + "++) if (equal(" + V + ", " + C + "[" + D + "])) { " + K + " = true; break; }";
    if (H) {
      G += "  }  ";
    }
    G += " if (!" + K + ") {   ";
    var w = w || [];
    w.push(G);
    G = "";
    if (B.createErrors !== false) {
      G += " { keyword: 'enum' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: { allowedValues: schema" + Y + " } ";
      if (B.opts.messages !== false) {
        G += " , message: 'should be equal to one of the allowed values' ";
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
    G += " }";
    if (F) {
      G += " else { ";
    }
    return G;
  };
}