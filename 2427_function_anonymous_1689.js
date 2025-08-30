(yB7, Q2B) => {
  Q2B.exports = function A(B, Q, Z) {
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
    if ((W || H) && B.opts.uniqueItems !== false) {
      if (H) {
        G += " var " + K + "; if (" + z + " === false || " + z + " === undefined) " + K + " = true; else if (typeof " + z + " != 'boolean') " + K + " = false; else { ";
      }
      G += " var i = " + V + ".length , " + K + " = true , j; if (i > 1) { ";
      var D = B.schema.items && B.schema.items.type;
      var C = Array.isArray(D);
      if (!D || D == "object" || D == "array" || C && (D.indexOf("object") >= 0 || D.indexOf("array") >= 0)) {
        G += " outer: for (;i--;) { for (j = i; j--;) { if (equal(" + V + "[i], " + V + "[j])) { " + K + " = false; break outer; } } } ";
      } else {
        G += " var itemIndices = {}, item; for (;i--;) { var item = " + V + "[i]; ";
        var w = "checkDataType" + (C ? "s" : "");
        G += " if (" + B.util[w](D, "item", B.opts.strictNumbers, true) + ") continue; ";
        if (C) {
          G += ` if (typeof item == 'string') item = '"' + item; `;
        }
        G += " if (typeof itemIndices[item] == 'number') { " + K + " = false; j = itemIndices[item]; break; } itemIndices[item] = i; } ";
      }
      G += " } ";
      if (H) {
        G += "  }  ";
      }
      G += " if (!" + K + ") {   ";
      var L = L || [];
      L.push(G);
      G = "";
      if (B.createErrors !== false) {
        G += " { keyword: 'uniqueItems' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: { i: i, j: j } ";
        if (B.opts.messages !== false) {
          G += " , message: 'should NOT have duplicate items (items ## ' + j + ' and ' + i + ' are identical)' ";
        }
        if (B.opts.verbose) {
          G += " , schema:  ";
          if (H) {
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
      var N = G;
      G = L.pop();
      if (!B.compositeRule && F) {
        if (B.async) {
          G += " throw new ValidationError([" + N + "]); ";
        } else {
          G += " validate.errors = [" + N + "]; return false; ";
        }
      } else {
        G += " var err = " + N + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
      }
      G += " } ";
      if (F) {
        G += " else { ";
      }
    } else if (F) {
      G += " if (true) { ";
    }
    return G;
  };
}