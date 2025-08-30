(PB7, rAB) => {
  rAB.exports = function A(B, Q, Z) {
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
    var C = "key" + Y;
    var w = "idx" + Y;
    var L = H.dataLevel = B.dataLevel + 1;
    var N = "data" + L;
    var T = "dataProperties" + Y;
    var M = Object.keys(W || {}).filter(P1);
    var P = B.schema.patternProperties || {};
    var _ = Object.keys(P).filter(P1);
    var b = B.schema.additionalProperties;
    var j = M.length || _.length;
    var l = b === false;
    var u = typeof b == "object" && Object.keys(b).length;
    var o = B.opts.removeAdditional;
    var m = l || u || o;
    var S = B.opts.ownProperties;
    var a = B.baseId;
    var W1 = B.schema.required;
    if (W1 && (!B.opts.$data || !W1.$data) && W1.length < B.opts.loopRequired) {
      var I1 = B.util.toHash(W1);
    }
    function P1(fA) {
      return fA !== "__proto__";
    }
    G += "var " + K + " = errors;var " + D + " = true;";
    if (S) {
      G += " var " + T + " = undefined;";
    }
    if (m) {
      if (S) {
        G += " " + T + " = " + T + " || Object.keys(" + V + "); for (var " + w + "=0; " + w + "<" + T + ".length; " + w + "++) { var " + C + " = " + T + "[" + w + "]; ";
      } else {
        G += " for (var " + C + " in " + V + ") { ";
      }
      if (j) {
        G += " var isAdditional" + Y + " = !(false ";
        if (M.length) {
          if (M.length > 8) {
            G += " || validate.schema" + J + ".hasOwnProperty(" + C + ") ";
          } else {
            var n1 = M;
            if (n1) {
              var Y0;
              var R0 = -1;
              var q0 = n1.length - 1;
              while (R0 < q0) {
                Y0 = n1[R0 += 1];
                G += " || " + C + " == " + B.util.toQuotedString(Y0) + " ";
              }
            }
          }
        }
        if (_.length) {
          var H1 = _;
          if (H1) {
            var m1;
            var k1 = -1;
            var I0 = H1.length - 1;
            while (k1 < I0) {
              m1 = H1[k1 += 1];
              G += " || " + B.usePattern(m1) + ".test(" + C + ") ";
            }
          }
        }
        G += " ); if (isAdditional" + Y + ") { ";
      }
      if (o == "all") {
        G += " delete " + V + "[" + C + "]; ";
      } else {
        var F0 = B.errorPath;
        var H0 = "' + " + C + " + '";
        if (B.opts._errorDataPathProperty) {
          B.errorPath = B.util.getPathExpr(B.errorPath, C, B.opts.jsonPointers);
        }
        if (l) {
          if (o) {
            G += " delete " + V + "[" + C + "]; ";
          } else {
            G += " " + D + " = false; ";
            var A1 = X;
            X = B.errSchemaPath + "/additionalProperties";
            var G1 = G1 || [];
            G1.push(G);
            G = "";
            if (B.createErrors !== false) {
              G += " { keyword: 'additionalProperties' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: { additionalProperty: '" + H0 + "' } ";
              if (B.opts.messages !== false) {
                G += " , message: '";
                if (B.opts._errorDataPathProperty) {
                  G += "is an invalid additional property";
                } else {
                  G += "should NOT have additional properties";
                }
                G += "' ";
              }
              if (B.opts.verbose) {
                G += " , schema: false , parentSchema: validate.schema" + B.schemaPath + " , data: " + V + " ";
              }
              G += " } ";
            } else {
              G += " {} ";
            }
            var F1 = G;
            G = G1.pop();
            if (!B.compositeRule && F) {
              if (B.async) {
                G += " throw new ValidationError([" + F1 + "]); ";
              } else {
                G += " validate.errors = [" + F1 + "]; return false; ";
              }
            } else {
              G += " var err = " + F1 + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
            }
            X = A1;
            if (F) {
              G += " break; ";
            }
          }
        } else if (u) {
          if (o == "failing") {
            G += " var " + K + " = errors;  ";
            var h1 = B.compositeRule;
            B.compositeRule = H.compositeRule = true;
            H.schema = b;
            H.schemaPath = B.schemaPath + ".additionalProperties";
            H.errSchemaPath = B.errSchemaPath + "/additionalProperties";
            H.errorPath = B.opts._errorDataPathProperty ? B.errorPath : B.util.getPathExpr(B.errorPath, C, B.opts.jsonPointers);
            var N1 = V + "[" + C + "]";
            H.dataPathArr[L] = C;
            var y1 = B.validate(H);
            H.baseId = a;
            if (B.util.varOccurences(y1, N) < 2) {
              G += " " + B.util.varReplace(y1, N, N1) + " ";
            } else {
              G += " var " + N + " = " + N1 + "; " + y1 + " ";
            }
            G += " if (!" + D + ") { errors = " + K + "; if (validate.errors !== null) { if (errors) validate.errors.length = errors; else validate.errors = null; } delete " + V + "[" + C + "]; }  ";
            B.compositeRule = H.compositeRule = h1;
          } else {
            H.schema = b;
            H.schemaPath = B.schemaPath + ".additionalProperties";
            H.errSchemaPath = B.errSchemaPath + "/additionalProperties";
            H.errorPath = B.opts._errorDataPathProperty ? B.errorPath : B.util.getPathExpr(B.errorPath, C, B.opts.jsonPointers);
            var N1 = V + "[" + C + "]";
            H.dataPathArr[L] = C;
            var y1 = B.validate(H);
            H.baseId = a;
            if (B.util.varOccurences(y1, N) < 2) {
              G += " " + B.util.varReplace(y1, N, N1) + " ";
            } else {
              G += " var " + N + " = " + N1 + "; " + y1 + " ";
            }
            if (F) {
              G += " if (!" + D + ") break; ";
            }
          }
        }
        B.errorPath = F0;
      }
      if (j) {
        G += " } ";
      }
      G += " }  ";
      if (F) {
        G += " if (" + D + ") { ";
        z += "}";
      }
    }
    var s1 = B.opts.useDefaults && !B.compositeRule;
    if (M.length) {
      var l1 = M;
      if (l1) {
        var Y0;
        var B0 = -1;
        var $0 = l1.length - 1;
        while (B0 < $0) {
          Y0 = l1[B0 += 1];
          var C1 = W[Y0];
          if (B.opts.strictKeywords ? typeof C1 == "object" && Object.keys(C1).length > 0 || C1 === false : B.util.schemaHasRules(C1, B.RULES.all)) {
            var r1 = B.util.getProperty(Y0);
            var N1 = V + r1;
            var f0 = s1 && C1.default !== undefined;
            H.schema = C1;
            H.schemaPath = J + r1;
            H.errSchemaPath = X + "/" + B.util.escapeFragment(Y0);
            H.errorPath = B.util.getPath(B.errorPath, Y0, B.opts.jsonPointers);
            H.dataPathArr[L] = B.util.toQuotedString(Y0);
            var y1 = B.validate(H);
            H.baseId = a;
            if (B.util.varOccurences(y1, N) < 2) {
              y1 = B.util.varReplace(y1, N, N1);
              var T0 = N1;
            } else {
              var T0 = N;
              G += " var " + N + " = " + N1 + "; ";
            }
            if (f0) {
              G += " " + y1 + " ";
            } else {
              if (I1 && I1[Y0]) {
                G += " if ( " + T0 + " === undefined ";
                if (S) {
                  G += " || ! Object.prototype.hasOwnProperty.call(" + V + ", '" + B.util.escapeQuotes(Y0) + "') ";
                }
                G += ") { " + D + " = false; ";
                var F0 = B.errorPath;
                var A1 = X;
                var r0 = B.util.escapeQuotes(Y0);
                if (B.opts._errorDataPathProperty) {
                  B.errorPath = B.util.getPath(F0, Y0, B.opts.jsonPointers);
                }
                X = B.errSchemaPath + "/required";
                var G1 = G1 || [];
                G1.push(G);
                G = "";
                if (B.createErrors !== false) {
                  G += " { keyword: 'required' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: { missingProperty: '" + r0 + "' } ";
                  if (B.opts.messages !== false) {
                    G += " , message: '";
                    if (B.opts._errorDataPathProperty) {
                      G += "is a required property";
                    } else {
                      G += "should have required property \\'" + r0 + "\\'";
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
                var F1 = G;
                G = G1.pop();
                if (!B.compositeRule && F) {
                  if (B.async) {
                    G += " throw new ValidationError([" + F1 + "]); ";
                  } else {
                    G += " validate.errors = [" + F1 + "]; return false; ";
                  }
                } else {
                  G += " var err = " + F1 + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
                }
                X = A1;
                B.errorPath = F0;
                G += " } else { ";
              } else if (F) {
                G += " if ( " + T0 + " === undefined ";
                if (S) {
                  G += " || ! Object.prototype.hasOwnProperty.call(" + V + ", '" + B.util.escapeQuotes(Y0) + "') ";
                }
                G += ") { " + D + " = true; } else { ";
              } else {
                G += " if (" + T0 + " !== undefined ";
                if (S) {
                  G += " &&   Object.prototype.hasOwnProperty.call(" + V + ", '" + B.util.escapeQuotes(Y0) + "') ";
                }
                G += " ) { ";
              }
              G += " " + y1 + " } ";
            }
          }
          if (F) {
            G += " if (" + D + ") { ";
            z += "}";
          }
        }
      }
    }
    if (_.length) {
      var MA = _;
      if (MA) {
        var m1;
        var FA = -1;
        var vA = MA.length - 1;
        while (FA < vA) {
          m1 = MA[FA += 1];
          var C1 = P[m1];
          if (B.opts.strictKeywords ? typeof C1 == "object" && Object.keys(C1).length > 0 || C1 === false : B.util.schemaHasRules(C1, B.RULES.all)) {
            H.schema = C1;
            H.schemaPath = B.schemaPath + ".patternProperties" + B.util.getProperty(m1);
            H.errSchemaPath = B.errSchemaPath + "/patternProperties/" + B.util.escapeFragment(m1);
            if (S) {
              G += " " + T + " = " + T + " || Object.keys(" + V + "); for (var " + w + "=0; " + w + "<" + T + ".length; " + w + "++) { var " + C + " = " + T + "[" + w + "]; ";
            } else {
              G += " for (var " + C + " in " + V + ") { ";
            }
            G += " if (" + B.usePattern(m1) + ".test(" + C + ")) { ";
            H.errorPath = B.util.getPathExpr(B.errorPath, C, B.opts.jsonPointers);
            var N1 = V + "[" + C + "]";
            H.dataPathArr[L] = C;
            var y1 = B.validate(H);
            H.baseId = a;
            if (B.util.varOccurences(y1, N) < 2) {
              G += " " + B.util.varReplace(y1, N, N1) + " ";
            } else {
              G += " var " + N + " = " + N1 + "; " + y1 + " ";
            }
            if (F) {
              G += " if (!" + D + ") break; ";
            }
            G += " } ";
            if (F) {
              G += " else " + D + " = true; ";
            }
            G += " }  ";
            if (F) {
              G += " if (" + D + ") { ";
              z += "}";
            }
          }
        }
      }
    }
    if (F) {
      G += " " + z + " if (" + K + " == errors) {";
    }
    return G;
  };
}