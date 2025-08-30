(DB7, PAB) => {
  PAB.exports = function A(B, Q, Z) {
    var G = " ";
    var Y = B.level;
    var I = B.dataLevel;
    var W = B.schema[Q];
    var J = B.schemaPath + B.util.getProperty(Q);
    var X = B.errSchemaPath + "/" + Q;
    var F = !B.opts.allErrors;
    var V = "data" + (I || "");
    var K = "errs__" + Y;
    var H = B.util.copy(B);
    var z = "";
    H.level++;
    var D = "valid" + H.level;
    var C = {};
    var w = {};
    var L = B.opts.ownProperties;
    for (P in W) {
      if (P == "__proto__") {
        continue;
      }
      var N = W[P];
      var T = Array.isArray(N) ? w : C;
      T[P] = N;
    }
    G += "var " + K + " = errors;";
    var M = B.errorPath;
    G += "var missing" + Y + ";";
    for (var P in w) {
      T = w[P];
      if (T.length) {
        G += " if ( " + V + B.util.getProperty(P) + " !== undefined ";
        if (L) {
          G += " && Object.prototype.hasOwnProperty.call(" + V + ", '" + B.util.escapeQuotes(P) + "') ";
        }
        if (F) {
          G += " && ( ";
          var _ = T;
          if (_) {
            var b;
            var j = -1;
            var l = _.length - 1;
            while (j < l) {
              b = _[j += 1];
              if (j) {
                G += " || ";
              }
              var u = B.util.getProperty(b);
              var o = V + u;
              G += " ( ( " + o + " === undefined ";
              if (L) {
                G += " || ! Object.prototype.hasOwnProperty.call(" + V + ", '" + B.util.escapeQuotes(b) + "') ";
              }
              G += ") && (missing" + Y + " = " + B.util.toQuotedString(B.opts.jsonPointers ? b : u) + ") ) ";
            }
          }
          G += ")) {  ";
          var m = "missing" + Y;
          var S = "' + " + m + " + '";
          if (B.opts._errorDataPathProperty) {
            B.errorPath = B.opts.jsonPointers ? B.util.getPathExpr(M, m, true) : M + " + " + m;
          }
          var a = a || [];
          a.push(G);
          G = "";
          if (B.createErrors !== false) {
            G += " { keyword: 'dependencies' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: { property: '" + B.util.escapeQuotes(P) + "', missingProperty: '" + S + "', depsCount: " + T.length + ", deps: '" + B.util.escapeQuotes(T.length == 1 ? T[0] : T.join(", ")) + "' } ";
            if (B.opts.messages !== false) {
              G += " , message: 'should have ";
              if (T.length == 1) {
                G += "property " + B.util.escapeQuotes(T[0]);
              } else {
                G += "properties " + B.util.escapeQuotes(T.join(", "));
              }
              G += " when property " + B.util.escapeQuotes(P) + " is present' ";
            }
            if (B.opts.verbose) {
              G += " , schema: validate.schema" + J + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + V + " ";
            }
            G += " } ";
          } else {
            G += " {} ";
          }
          var W1 = G;
          G = a.pop();
          if (!B.compositeRule && F) {
            if (B.async) {
              G += " throw new ValidationError([" + W1 + "]); ";
            } else {
              G += " validate.errors = [" + W1 + "]; return false; ";
            }
          } else {
            G += " var err = " + W1 + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
          }
        } else {
          G += " ) { ";
          var I1 = T;
          if (I1) {
            var b;
            var P1 = -1;
            var n1 = I1.length - 1;
            while (P1 < n1) {
              b = I1[P1 += 1];
              var u = B.util.getProperty(b);
              var S = B.util.escapeQuotes(b);
              var o = V + u;
              if (B.opts._errorDataPathProperty) {
                B.errorPath = B.util.getPath(M, b, B.opts.jsonPointers);
              }
              G += " if ( " + o + " === undefined ";
              if (L) {
                G += " || ! Object.prototype.hasOwnProperty.call(" + V + ", '" + B.util.escapeQuotes(b) + "') ";
              }
              G += ") {  var err =   ";
              if (B.createErrors !== false) {
                G += " { keyword: 'dependencies' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: { property: '" + B.util.escapeQuotes(P) + "', missingProperty: '" + S + "', depsCount: " + T.length + ", deps: '" + B.util.escapeQuotes(T.length == 1 ? T[0] : T.join(", ")) + "' } ";
                if (B.opts.messages !== false) {
                  G += " , message: 'should have ";
                  if (T.length == 1) {
                    G += "property " + B.util.escapeQuotes(T[0]);
                  } else {
                    G += "properties " + B.util.escapeQuotes(T.join(", "));
                  }
                  G += " when property " + B.util.escapeQuotes(P) + " is present' ";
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
        G += " }   ";
        if (F) {
          z += "}";
          G += " else { ";
        }
      }
    }
    B.errorPath = M;
    var Y0 = H.baseId;
    for (var P in C) {
      var N = C[P];
      if (B.opts.strictKeywords ? typeof N == "object" && Object.keys(N).length > 0 || N === false : B.util.schemaHasRules(N, B.RULES.all)) {
        G += " " + D + " = true; if ( " + V + B.util.getProperty(P) + " !== undefined ";
        if (L) {
          G += " && Object.prototype.hasOwnProperty.call(" + V + ", '" + B.util.escapeQuotes(P) + "') ";
        }
        G += ") { ";
        H.schema = N;
        H.schemaPath = J + B.util.getProperty(P);
        H.errSchemaPath = X + "/" + B.util.escapeFragment(P);
        G += "  " + B.validate(H) + " ";
        H.baseId = Y0;
        G += " }  ";
        if (F) {
          G += " if (" + D + ") { ";
          z += "}";
        }
      }
    }
    if (F) {
      G += "   " + z + " if (" + K + " == errors) {";
    }
    return G;
  };
}