(YB7, r0B) => {
  r0B.exports = function A(B, Q, Z) {
    var G = "";
    var Y = B.schema.$async === true;
    var I = B.util.schemaHasRulesExcept(B.schema, B.RULES.all, "$ref");
    var W = B.self._getId(B.schema);
    if (B.opts.strictKeywords) {
      var J = B.util.schemaUnknownRules(B.schema, B.RULES.keywords);
      if (J) {
        var X = "unknown keyword: " + J;
        if (B.opts.strictKeywords === "log") {
          B.logger.warn(X);
        } else {
          throw new Error(X);
        }
      }
    }
    if (B.isTop) {
      G += " var validate = ";
      if (Y) {
        B.async = true;
        G += "async ";
      }
      G += "function(data, dataPath, parentData, parentDataProperty, rootData) { 'use strict'; ";
      if (W && (B.opts.sourceCode || B.opts.processCode)) {
        G += " " + ("/*# sourceURL=" + W + " */") + " ";
      }
    }
    if (typeof B.schema == "boolean" || !I && !B.schema.$ref) {
      var Q = "false schema";
      var F = B.level;
      var V = B.dataLevel;
      var K = B.schema[Q];
      var H = B.schemaPath + B.util.getProperty(Q);
      var z = B.errSchemaPath + "/" + Q;
      var M = !B.opts.allErrors;
      var b;
      var D = "data" + (V || "");
      var T = "valid" + F;
      if (B.schema === false) {
        if (B.isTop) {
          M = true;
        } else {
          G += " var " + T + " = false; ";
        }
        var C = C || [];
        C.push(G);
        G = "";
        if (B.createErrors !== false) {
          G += " { keyword: '" + (b || "false schema") + "' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(z) + " , params: {} ";
          if (B.opts.messages !== false) {
            G += " , message: 'boolean schema is false' ";
          }
          if (B.opts.verbose) {
            G += " , schema: false , parentSchema: validate.schema" + B.schemaPath + " , data: " + D + " ";
          }
          G += " } ";
        } else {
          G += " {} ";
        }
        var w = G;
        G = C.pop();
        if (!B.compositeRule && M) {
          if (B.async) {
            G += " throw new ValidationError([" + w + "]); ";
          } else {
            G += " validate.errors = [" + w + "]; return false; ";
          }
        } else {
          G += " var err = " + w + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
        }
      } else if (B.isTop) {
        if (Y) {
          G += " return data; ";
        } else {
          G += " validate.errors = null; return true; ";
        }
      } else {
        G += " var " + T + " = true; ";
      }
      if (B.isTop) {
        G += " }; return validate; ";
      }
      return G;
    }
    if (B.isTop) {
      var L = B.isTop;
      var F = B.level = 0;
      var V = B.dataLevel = 0;
      var D = "data";
      B.rootId = B.resolve.fullPath(B.self._getId(B.root.schema));
      B.baseId = B.baseId || B.rootId;
      delete B.isTop;
      B.dataPathArr = [""];
      if (B.schema.default !== undefined && B.opts.useDefaults && B.opts.strictDefaults) {
        var N = "default is ignored in the schema root";
        if (B.opts.strictDefaults === "log") {
          B.logger.warn(N);
        } else {
          throw new Error(N);
        }
      }
      G += " var vErrors = null; ";
      G += " var errors = 0;     ";
      G += " if (rootData === undefined) rootData = data; ";
    } else {
      var {
        level: F,
        dataLevel: V
      } = B;
      var D = "data" + (V || "");
      if (W) {
        B.baseId = B.resolve.url(B.baseId, W);
      }
      if (Y && !B.async) {
        throw new Error("async schema in sync schema");
      }
      G += " var errs_" + F + " = errors;";
    }
    var T = "valid" + F;
    var M = !B.opts.allErrors;
    var P = "";
    var _ = "";
    var b;
    var j = B.schema.type;
    var l = Array.isArray(j);
    if (j && B.opts.nullable && B.schema.nullable === true) {
      if (l) {
        if (j.indexOf("null") == -1) {
          j = j.concat("null");
        }
      } else if (j != "null") {
        j = [j, "null"];
        l = true;
      }
    }
    if (l && j.length == 1) {
      j = j[0];
      l = false;
    }
    if (B.schema.$ref && I) {
      if (B.opts.extendRefs == "fail") {
        throw new Error("$ref: validation keywords used in schema at path \"" + B.errSchemaPath + "\" (see option extendRefs)");
      } else if (B.opts.extendRefs !== true) {
        I = false;
        B.logger.warn("$ref: keywords ignored in schema at path \"" + B.errSchemaPath + "\"");
      }
    }
    if (B.schema.$comment && B.opts.$comment) {
      G += " " + B.RULES.all.$comment.code(B, "$comment");
    }
    if (j) {
      if (B.opts.coerceTypes) {
        var u = B.util.coerceToTypes(B.opts.coerceTypes, j);
      }
      var o = B.RULES.types[j];
      if (u || l || o === true || o && !C1(o)) {
        var H = B.schemaPath + ".type";
        var z = B.errSchemaPath + "/type";
        var H = B.schemaPath + ".type";
        var z = B.errSchemaPath + "/type";
        var m = l ? "checkDataTypes" : "checkDataType";
        G += " if (" + B.util[m](j, D, B.opts.strictNumbers, true) + ") { ";
        if (u) {
          var S = "dataType" + F;
          var a = "coerced" + F;
          G += " var " + S + " = typeof " + D + "; var " + a + " = undefined; ";
          if (B.opts.coerceTypes == "array") {
            G += " if (" + S + " == 'object' && Array.isArray(" + D + ") && " + D + ".length == 1) { " + D + " = " + D + "[0]; " + S + " = typeof " + D + "; if (" + B.util.checkDataType(B.schema.type, D, B.opts.strictNumbers) + ") " + a + " = " + D + "; } ";
          }
          G += " if (" + a + " !== undefined) ; ";
          var W1 = u;
          if (W1) {
            var I1;
            var P1 = -1;
            var n1 = W1.length - 1;
            while (P1 < n1) {
              I1 = W1[P1 += 1];
              if (I1 == "string") {
                G += " else if (" + S + " == 'number' || " + S + " == 'boolean') " + a + " = '' + " + D + "; else if (" + D + " === null) " + a + " = ''; ";
              } else if (I1 == "number" || I1 == "integer") {
                G += " else if (" + S + " == 'boolean' || " + D + " === null || (" + S + " == 'string' && " + D + " && " + D + " == +" + D + " ";
                if (I1 == "integer") {
                  G += " && !(" + D + " % 1)";
                }
                G += ")) " + a + " = +" + D + "; ";
              } else if (I1 == "boolean") {
                G += " else if (" + D + " === 'false' || " + D + " === 0 || " + D + " === null) " + a + " = false; else if (" + D + " === 'true' || " + D + " === 1) " + a + " = true; ";
              } else if (I1 == "null") {
                G += " else if (" + D + " === '' || " + D + " === 0 || " + D + " === false) " + a + " = null; ";
              } else if (B.opts.coerceTypes == "array" && I1 == "array") {
                G += " else if (" + S + " == 'string' || " + S + " == 'number' || " + S + " == 'boolean' || " + D + " == null) " + a + " = [" + D + "]; ";
              }
            }
          }
          G += " else {   ";
          var C = C || [];
          C.push(G);
          G = "";
          if (B.createErrors !== false) {
            G += " { keyword: '" + (b || "type") + "' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(z) + " , params: { type: '";
            if (l) {
              G += "" + j.join(",");
            } else {
              G += "" + j;
            }
            G += "' } ";
            if (B.opts.messages !== false) {
              G += " , message: 'should be ";
              if (l) {
                G += "" + j.join(",");
              } else {
                G += "" + j;
              }
              G += "' ";
            }
            if (B.opts.verbose) {
              G += " , schema: validate.schema" + H + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + D + " ";
            }
            G += " } ";
          } else {
            G += " {} ";
          }
          var w = G;
          G = C.pop();
          if (!B.compositeRule && M) {
            if (B.async) {
              G += " throw new ValidationError([" + w + "]); ";
            } else {
              G += " validate.errors = [" + w + "]; return false; ";
            }
          } else {
            G += " var err = " + w + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
          }
          G += " } if (" + a + " !== undefined) {  ";
          var Y0 = V ? "data" + (V - 1 || "") : "parentData";
          var R0 = V ? B.dataPathArr[V] : "parentDataProperty";
          G += " " + D + " = " + a + "; ";
          if (!V) {
            G += "if (" + Y0 + " !== undefined)";
          }
          G += " " + Y0 + "[" + R0 + "] = " + a + "; } ";
        } else {
          var C = C || [];
          C.push(G);
          G = "";
          if (B.createErrors !== false) {
            G += " { keyword: '" + (b || "type") + "' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(z) + " , params: { type: '";
            if (l) {
              G += "" + j.join(",");
            } else {
              G += "" + j;
            }
            G += "' } ";
            if (B.opts.messages !== false) {
              G += " , message: 'should be ";
              if (l) {
                G += "" + j.join(",");
              } else {
                G += "" + j;
              }
              G += "' ";
            }
            if (B.opts.verbose) {
              G += " , schema: validate.schema" + H + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + D + " ";
            }
            G += " } ";
          } else {
            G += " {} ";
          }
          var w = G;
          G = C.pop();
          if (!B.compositeRule && M) {
            if (B.async) {
              G += " throw new ValidationError([" + w + "]); ";
            } else {
              G += " validate.errors = [" + w + "]; return false; ";
            }
          } else {
            G += " var err = " + w + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
          }
        }
        G += " } ";
      }
    }
    if (B.schema.$ref && !I) {
      G += " " + B.RULES.all.$ref.code(B, "$ref") + " ";
      if (M) {
        G += " } if (errors === ";
        if (L) {
          G += "0";
        } else {
          G += "errs_" + F;
        }
        G += ") { ";
        _ += "}";
      }
    } else {
      var q0 = B.RULES;
      if (q0) {
        var o;
        var H1 = -1;
        var m1 = q0.length - 1;
        while (H1 < m1) {
          o = q0[H1 += 1];
          if (C1(o)) {
            if (o.type) {
              G += " if (" + B.util.checkDataType(o.type, D, B.opts.strictNumbers) + ") { ";
            }
            if (B.opts.useDefaults) {
              if (o.type == "object" && B.schema.properties) {
                var K = B.schema.properties;
                var k1 = Object.keys(K);
                var I0 = k1;
                if (I0) {
                  var F0;
                  var H0 = -1;
                  var A1 = I0.length - 1;
                  while (H0 < A1) {
                    F0 = I0[H0 += 1];
                    var G1 = K[F0];
                    if (G1.default !== undefined) {
                      var F1 = D + B.util.getProperty(F0);
                      if (B.compositeRule) {
                        if (B.opts.strictDefaults) {
                          var N = "default is ignored for: " + F1;
                          if (B.opts.strictDefaults === "log") {
                            B.logger.warn(N);
                          } else {
                            throw new Error(N);
                          }
                        }
                      } else {
                        G += " if (" + F1 + " === undefined ";
                        if (B.opts.useDefaults == "empty") {
                          G += " || " + F1 + " === null || " + F1 + " === '' ";
                        }
                        G += " ) " + F1 + " = ";
                        if (B.opts.useDefaults == "shared") {
                          G += " " + B.useDefault(G1.default) + " ";
                        } else {
                          G += " " + JSON.stringify(G1.default) + " ";
                        }
                        G += "; ";
                      }
                    }
                  }
                }
              } else if (o.type == "array" && Array.isArray(B.schema.items)) {
                var h1 = B.schema.items;
                if (h1) {
                  var G1;
                  var P1 = -1;
                  var N1 = h1.length - 1;
                  while (P1 < N1) {
                    G1 = h1[P1 += 1];
                    if (G1.default !== undefined) {
                      var F1 = D + "[" + P1 + "]";
                      if (B.compositeRule) {
                        if (B.opts.strictDefaults) {
                          var N = "default is ignored for: " + F1;
                          if (B.opts.strictDefaults === "log") {
                            B.logger.warn(N);
                          } else {
                            throw new Error(N);
                          }
                        }
                      } else {
                        G += " if (" + F1 + " === undefined ";
                        if (B.opts.useDefaults == "empty") {
                          G += " || " + F1 + " === null || " + F1 + " === '' ";
                        }
                        G += " ) " + F1 + " = ";
                        if (B.opts.useDefaults == "shared") {
                          G += " " + B.useDefault(G1.default) + " ";
                        } else {
                          G += " " + JSON.stringify(G1.default) + " ";
                        }
                        G += "; ";
                      }
                    }
                  }
                }
              }
            }
            var y1 = o.rules;
            if (y1) {
              var s1;
              var l1 = -1;
              var B0 = y1.length - 1;
              while (l1 < B0) {
                s1 = y1[l1 += 1];
                if (r1(s1)) {
                  var $0 = s1.code(B, s1.keyword, o.type);
                  if ($0) {
                    G += " " + $0 + " ";
                    if (M) {
                      P += "}";
                    }
                  }
                }
              }
            }
            if (M) {
              G += " " + P + " ";
              P = "";
            }
            if (o.type) {
              G += " } ";
              if (j && j === o.type && !u) {
                G += " else { ";
                var H = B.schemaPath + ".type";
                var z = B.errSchemaPath + "/type";
                var C = C || [];
                C.push(G);
                G = "";
                if (B.createErrors !== false) {
                  G += " { keyword: '" + (b || "type") + "' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(z) + " , params: { type: '";
                  if (l) {
                    G += "" + j.join(",");
                  } else {
                    G += "" + j;
                  }
                  G += "' } ";
                  if (B.opts.messages !== false) {
                    G += " , message: 'should be ";
                    if (l) {
                      G += "" + j.join(",");
                    } else {
                      G += "" + j;
                    }
                    G += "' ";
                  }
                  if (B.opts.verbose) {
                    G += " , schema: validate.schema" + H + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + D + " ";
                  }
                  G += " } ";
                } else {
                  G += " {} ";
                }
                var w = G;
                G = C.pop();
                if (!B.compositeRule && M) {
                  if (B.async) {
                    G += " throw new ValidationError([" + w + "]); ";
                  } else {
                    G += " validate.errors = [" + w + "]; return false; ";
                  }
                } else {
                  G += " var err = " + w + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
                }
                G += " } ";
              }
            }
            if (M) {
              G += " if (errors === ";
              if (L) {
                G += "0";
              } else {
                G += "errs_" + F;
              }
              G += ") { ";
              _ += "}";
            }
          }
        }
      }
    }
    if (M) {
      G += " " + _ + " ";
    }
    if (L) {
      if (Y) {
        G += " if (errors === 0) return data;           ";
        G += " else throw new ValidationError(vErrors); ";
      } else {
        G += " validate.errors = vErrors; ";
        G += " return errors === 0;       ";
      }
      G += " }; return validate;";
    } else {
      G += " var " + T + " = errors === errs_" + F + ";";
    }
    function C1(T0) {
      var r0 = T0.rules;
      for (var MA = 0; MA < r0.length; MA++) {
        if (r1(r0[MA])) {
          return true;
        }
      }
    }
    function r1(T0) {
      return B.schema[T0.keyword] !== undefined || T0.implements && f0(T0);
    }
    function f0(T0) {
      var r0 = T0.implements;
      for (var MA = 0; MA < r0.length; MA++) {
        if (B.schema[r0[MA]] !== undefined) {
          return true;
        }
      }
    }
    return G;
  };
}