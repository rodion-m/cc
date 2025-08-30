(TB7, aAB) => {
  aAB.exports = function A(B, Q, Z) {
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
    var z = K ? "(new RegExp(" + H + "))" : B.usePattern(W);
    G += "if ( ";
    if (K) {
      G += " (" + H + " !== undefined && typeof " + H + " != 'string') || ";
    }
    G += " !" + z + ".test(" + V + ") ) {   ";
    var D = D || [];
    D.push(G);
    G = "";
    if (B.createErrors !== false) {
      G += " { keyword: 'pattern' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: { pattern:  ";
      if (K) {
        G += "" + H;
      } else {
        G += "" + B.util.toQuotedString(W);
      }
      G += "  } ";
      if (B.opts.messages !== false) {
        G += ` , message: 'should match pattern "`;
        if (K) {
          G += "' + " + H + " + '";
        } else {
          G += "" + B.util.escapeQuotes(W);
        }
        G += `"' `;
      }
      if (B.opts.verbose) {
        G += " , schema:  ";
        if (K) {
          G += "validate.schema" + J;
        } else {
          G += "" + B.util.toQuotedString(W);
        }
        G += "         , parentSchema: validate.schema" + B.schemaPath + " , data: " + V + " ";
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
    G += "} ";
    if (F) {
      G += " else { ";
    }
    return G;
  };
}