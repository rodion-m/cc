(HB7, MAB) => {
  MAB.exports = function A(B, Q, Z) {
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
    if (!H) {
      G += " var schema" + Y + " = validate.schema" + J + ";";
    }
    G += "var " + K + " = equal(" + V + ", schema" + Y + "); if (!" + K + ") {   ";
    var D = D || [];
    D.push(G);
    G = "";
    if (B.createErrors !== false) {
      G += " { keyword: 'const' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: { allowedValue: schema" + Y + " } ";
      if (B.opts.messages !== false) {
        G += " , message: 'should be equal to constant' ";
      }
      if (B.opts.verbose) {
        G += " , schema: validate.schema" + J + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + V + " ";
      }
      G += " } ";
    } else {
      G += " {} ";
    }
    var C = G;
    G = D.pop();
    if (!B.compositeRule && F) {
      if (B.async) {
        G += " throw new ValidationError([" + C + "]); ";
      } else {
        G += " validate.errors = [" + C + "]; return false; ";
      }
    } else {
      G += " var err = " + C + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
    }
    G += " }";
    if (F) {
      G += " else { ";
    }
    return G;
  };
}