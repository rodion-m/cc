(jB7, A2B) => {
  A2B.exports = function A(B, Q, Z) {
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
    var D = "schema" + Y;
    if (!H) {
      if (W.length < B.opts.loopRequired && B.schema.properties && Object.keys(B.schema.properties).length) {
        var C = [];
        var w = W;
        if (w) {
          var L;
          var N = -1;
          var T = w.length - 1;
          while (N < T) {
            L = w[N += 1];
            var M = B.schema.properties[L];
            if (!M || !(B.opts.strictKeywords ? typeof M == "object" && Object.keys(M).length > 0 || M === false : B.util.schemaHasRules(M, B.RULES.all))) {
              C[C.length] = L;
            }
          }
        }
      } else {
        var C = W;
      }
    }
    if (H || C.length) {
      var P = B.errorPath;
      var _ = H || C.length >= B.opts.loopRequired;
      var b = B.opts.ownProperties;
      if (F) {
        G += " var missing" + Y + "; ";
        if (_) {
          if (!H) {
            G += " var " + D + " = validate.schema" + J + "; ";
          }
          var j = "i" + Y;
          var l = "schema" + Y + "[" + j + "]";
          var u = "' + " + l + " + '";
          if (B.opts._errorDataPathProperty) {
            B.errorPath = B.util.getPathExpr(P, l, B.opts.jsonPointers);
          }
          G += " var " + K + " = true; ";
          if (H) {
            G += " if (schema" + Y + " === undefined) " + K + " = true; else if (!Array.isArray(schema" + Y + ")) " + K + " = false; else {";
          }
          G += " for (var " + j + " = 0; " + j + " < " + D + ".length; " + j + "++) { " + K + " = " + V + "[" + D + "[" + j + "]] !== undefined ";
          if (b) {
            G += " &&   Object.prototype.hasOwnProperty.call(" + V + ", " + D + "[" + j + "]) ";
          }
          G += "; if (!" + K + ") break; } ";
          if (H) {
            G += "  }  ";
          }
          G += "  if (!" + K + ") {   ";
          var o = o || [];
          o.push(G);
          G = "";
          if (B.createErrors !== false) {
            G += " { keyword: 'required' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: { missingProperty: '" + u + "' } ";
            if (B.opts.messages !== false) {
              G += " , message: '";
              if (B.opts._errorDataPathProperty) {
                G += "is a required property";
              } else {
                G += "should have required property \\'" + u + "\\'";
              }
              G += "' ";
            }
            if (B.opts.verbose) {
              G += " , schema: validate.schema" + J + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + V + " ";
            }
            G += " } ";
          } else {
            G += " {} ";
          }
          var m = G;
          G = o.pop();
          if (!B.compositeRule && F) {
            if (B.async) {
              G += " throw new ValidationError([" + m + "]); ";
            } else {
              G += " validate.errors = [" + m + "]; return false; ";
            }
          } else {
            G += " var err = " + m + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
          }
          G += " } else { ";
        } else {
          G += " if ( ";
          var S = C;
          if (S) {
            var a;
            var j = -1;
            var W1 = S.length - 1;
            while (j < W1) {
              a = S[j += 1];
              if (j) {
                G += " || ";
              }
              var I1 = B.util.getProperty(a);
              var P1 = V + I1;
              G += " ( ( " + P1 + " === undefined ";
              if (b) {
                G += " || ! Object.prototype.hasOwnProperty.call(" + V + ", '" + B.util.escapeQuotes(a) + "') ";
              }
              G += ") && (missing" + Y + " = " + B.util.toQuotedString(B.opts.jsonPointers ? a : I1) + ") ) ";
            }
          }
          G += ") {  ";
          var l = "missing" + Y;
          var u = "' + " + l + " + '";
          if (B.opts._errorDataPathProperty) {
            B.errorPath = B.opts.jsonPointers ? B.util.getPathExpr(P, l, true) : P + " + " + l;
          }
          var o = o || [];
          o.push(G);
          G = "";
          if (B.createErrors !== false) {
            G += " { keyword: 'required' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: { missingProperty: '" + u + "' } ";
            if (B.opts.messages !== false) {
              G += " , message: '";
              if (B.opts._errorDataPathProperty) {
                G += "is a required property";
              } else {
                G += "should have required property \\'" + u + "\\'";
              }
              G += "' ";
            }
            if (B.opts.verbose) {
              G += " , schema: validate.schema" + J + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + V + " ";
            }
            G += " } ";
          } else {
            G += " {} ";
          }
          var m = G;
          G = o.pop();
          if (!B.compositeRule && F) {
            if (B.async) {
              G += " throw new ValidationError([" + m + "]); ";
            } else {
              G += " validate.errors = [" + m + "]; return false; ";
            }
          } else {
            G += " var err = " + m + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
          }
          G += " } else { ";
        }
      } else if (_) {
        if (!H) {
          G += " var " + D + " = validate.schema" + J + "; ";
        }
        var j = "i" + Y;
        var l = "schema" + Y + "[" + j + "]";
        var u = "' + " + l + " + '";
        if (B.opts._errorDataPathProperty) {
          B.errorPath = B.util.getPathExpr(P, l, B.opts.jsonPointers);
        }
        if (H) {
          G += " if (" + D + " && !Array.isArray(" + D + ")) {  var err =   ";
          if (B.createErrors !== false) {
            G += " { keyword: 'required' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: { missingProperty: '" + u + "' } ";
            if (B.opts.messages !== false) {
              G += " , message: '";
              if (B.opts._errorDataPathProperty) {
                G += "is a required property";
              } else {
                G += "should have required property \\'" + u + "\\'";
              }
              G += "' ";
            }
            if (B.opts.verbose) {
              G += " , schema: validate.schema" + J + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + V + " ";
            }
            G += " } ";
          } else {
            G += " {} ";
          }
          G += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; } else if (" + D + " !== undefined) { ";
        }
        G += " for (var " + j + " = 0; " + j + " < " + D + ".length; " + j + "++) { if (" + V + "[" + D + "[" + j + "]] === undefined ";
        if (b) {
          G += " || ! Object.prototype.hasOwnProperty.call(" + V + ", " + D + "[" + j + "]) ";
        }
        G += ") {  var err =   ";
        if (B.createErrors !== false) {
          G += " { keyword: 'required' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: { missingProperty: '" + u + "' } ";
          if (B.opts.messages !== false) {
            G += " , message: '";
            if (B.opts._errorDataPathProperty) {
              G += "is a required property";
            } else {
              G += "should have required property \\'" + u + "\\'";
            }
            G += "' ";
          }
          if (B.opts.verbose) {
            G += " , schema: validate.schema" + J + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + V + " ";
          }
          G += " } ";
        } else {
          G += " {} ";
        }
        G += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; } } ";
        if (H) {
          G += "  }  ";
        }
      } else {
        var n1 = C;
        if (n1) {
          var a;
          var Y0 = -1;
          var R0 = n1.length - 1;
          while (Y0 < R0) {
            a = n1[Y0 += 1];
            var I1 = B.util.getProperty(a);
            var u = B.util.escapeQuotes(a);
            var P1 = V + I1;
            if (B.opts._errorDataPathProperty) {
              B.errorPath = B.util.getPath(P, a, B.opts.jsonPointers);
            }
            G += " if ( " + P1 + " === undefined ";
            if (b) {
              G += " || ! Object.prototype.hasOwnProperty.call(" + V + ", '" + B.util.escapeQuotes(a) + "') ";
            }
            G += ") {  var err =   ";
            if (B.createErrors !== false) {
              G += " { keyword: 'required' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: { missingProperty: '" + u + "' } ";
              if (B.opts.messages !== false) {
                G += " , message: '";
                if (B.opts._errorDataPathProperty) {
                  G += "is a required property";
                } else {
                  G += "should have required property \\'" + u + "\\'";
                }
                G += "' ";
              }
              if (B.opts.verbose) {
                G += " , schema: validate.schema" + J + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + V + " ";
              }
              G += " } ";
            } else {
              G += " {} ";
            }
            G += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; } ";
          }
        }
      }
      B.errorPath = P;
    } else if (F) {
      G += " if (true) {";
    }
    return G;
  };
}