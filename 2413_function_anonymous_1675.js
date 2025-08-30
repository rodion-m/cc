(UB7, kAB) => {
  kAB.exports = function A(B, Q, Z) {
    var G = " ";
    var Y = B.level;
    var I = B.dataLevel;
    var W = B.schema[Q];
    var J = B.schemaPath + B.util.getProperty(Q);
    var X = B.errSchemaPath + "/" + Q;
    var F = !B.opts.allErrors;
    var V = "data" + (I || "");
    if (B.opts.format === false) {
      if (F) {
        G += " if (true) { ";
      }
      return G;
    }
    var K = B.opts.$data && W && W.$data;
    var H;
    if (K) {
      G += " var schema" + Y + " = " + B.util.getData(W.$data, I, B.dataPathArr) + "; ";
      H = "schema" + Y;
    } else {
      H = W;
    }
    var z = B.opts.unknownFormats;
    var D = Array.isArray(z);
    if (K) {
      var C = "format" + Y;
      var w = "isObject" + Y;
      var L = "formatType" + Y;
      G += " var " + C + " = formats[" + H + "]; var " + w + " = typeof " + C + " == 'object' && !(" + C + " instanceof RegExp) && " + C + ".validate; var " + L + " = " + w + " && " + C + ".type || 'string'; if (" + w + ") { ";
      if (B.async) {
        G += " var async" + Y + " = " + C + ".async; ";
      }
      G += " " + C + " = " + C + ".validate; } if (  ";
      if (K) {
        G += " (" + H + " !== undefined && typeof " + H + " != 'string') || ";
      }
      G += " (";
      if (z != "ignore") {
        G += " (" + H + " && !" + C + " ";
        if (D) {
          G += " && self._opts.unknownFormats.indexOf(" + H + ") == -1 ";
        }
        G += ") || ";
      }
      G += " (" + C + " && " + L + " == '" + Z + "' && !(typeof " + C + " == 'function' ? ";
      if (B.async) {
        G += " (async" + Y + " ? await " + C + "(" + V + ") : " + C + "(" + V + ")) ";
      } else {
        G += " " + C + "(" + V + ") ";
      }
      G += " : " + C + ".test(" + V + "))))) {";
    } else {
      var C = B.formats[W];
      if (!C) {
        if (z == "ignore") {
          B.logger.warn("unknown format \"" + W + "\" ignored in schema at path \"" + B.errSchemaPath + "\"");
          if (F) {
            G += " if (true) { ";
          }
          return G;
        } else if (D && z.indexOf(W) >= 0) {
          if (F) {
            G += " if (true) { ";
          }
          return G;
        } else {
          throw new Error("unknown format \"" + W + "\" is used in schema at path \"" + B.errSchemaPath + "\"");
        }
      }
      var w = typeof C == "object" && !(C instanceof RegExp) && C.validate;
      var L = w && C.type || "string";
      if (w) {
        var N = C.async === true;
        C = C.validate;
      }
      if (L != Z) {
        if (F) {
          G += " if (true) { ";
        }
        return G;
      }
      if (N) {
        if (!B.async) {
          throw new Error("async format in sync schema");
        }
        var T = "formats" + B.util.getProperty(W) + ".validate";
        G += " if (!(await " + T + "(" + V + "))) { ";
      } else {
        G += " if (! ";
        var T = "formats" + B.util.getProperty(W);
        if (w) {
          T += ".validate";
        }
        if (typeof C == "function") {
          G += " " + T + "(" + V + ") ";
        } else {
          G += " " + T + ".test(" + V + ") ";
        }
        G += ") { ";
      }
    }
    var M = M || [];
    M.push(G);
    G = "";
    if (B.createErrors !== false) {
      G += " { keyword: 'format' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: { format:  ";
      if (K) {
        G += "" + H;
      } else {
        G += "" + B.util.toQuotedString(W);
      }
      G += "  } ";
      if (B.opts.messages !== false) {
        G += ` , message: 'should match format "`;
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
    var P = G;
    G = M.pop();
    if (!B.compositeRule && F) {
      if (B.async) {
        G += " throw new ValidationError([" + P + "]); ";
      } else {
        G += " validate.errors = [" + P + "]; return false; ";
      }
    } else {
      G += " var err = " + P + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
    }
    G += " } ";
    if (F) {
      G += " else { ";
    }
    return G;
  };
}