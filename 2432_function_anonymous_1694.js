(bB7, D2B) => {
  D2B.exports = function A(B, Q, Z) {
    var G = " ";
    var Y = B.level;
    var I = B.dataLevel;
    var W = B.schema[Q];
    var J = B.schemaPath + B.util.getProperty(Q);
    var X = B.errSchemaPath + "/" + Q;
    var F = !B.opts.allErrors;
    var V;
    var K = "data" + (I || "");
    var H = "valid" + Y;
    var z = "errs__" + Y;
    var D = B.opts.$data && W && W.$data;
    var C;
    if (D) {
      G += " var schema" + Y + " = " + B.util.getData(W.$data, I, B.dataPathArr) + "; ";
      C = "schema" + Y;
    } else {
      C = W;
    }
    var w = this;
    var L = "definition" + Y;
    var N = w.definition;
    var T = "";
    var M;
    var P;
    var _;
    var b;
    var j;
    if (D && N.$data) {
      j = "keywordValidate" + Y;
      var l = N.validateSchema;
      G += " var " + L + " = RULES.custom['" + Q + "'].definition; var " + j + " = " + L + ".validate;";
    } else {
      b = B.useCustomRule(w, W, B.schema, B);
      if (!b) {
        return;
      }
      C = "validate.schema" + J;
      j = b.code;
      M = N.compile;
      P = N.inline;
      _ = N.macro;
    }
    var u = j + ".errors";
    var o = "i" + Y;
    var m = "ruleErr" + Y;
    var S = N.async;
    if (S && !B.async) {
      throw new Error("async keyword in sync schema");
    }
    if (!P && !_) {
      G += "" + u + " = null;";
    }
    G += "var " + z + " = errors;var " + H + ";";
    if (D && N.$data) {
      T += "}";
      G += " if (" + C + " === undefined) { " + H + " = true; } else { ";
      if (l) {
        T += "}";
        G += " " + H + " = " + L + ".validateSchema(" + C + "); if (" + H + ") { ";
      }
    }
    if (P) {
      if (N.statements) {
        G += " " + b.validate + " ";
      } else {
        G += " " + H + " = " + b.validate + "; ";
      }
    } else if (_) {
      var a = B.util.copy(B);
      var T = "";
      a.level++;
      var W1 = "valid" + a.level;
      a.schema = b.validate;
      a.schemaPath = "";
      var I1 = B.compositeRule;
      B.compositeRule = a.compositeRule = true;
      var P1 = B.validate(a).replace(/validate\.schema/g, j);
      B.compositeRule = a.compositeRule = I1;
      G += " " + P1;
    } else {
      var n1 = n1 || [];
      n1.push(G);
      G = "";
      G += "  " + j + ".call( ";
      if (B.opts.passContext) {
        G += "this";
      } else {
        G += "self";
      }
      if (M || N.schema === false) {
        G += " , " + K + " ";
      } else {
        G += " , " + C + " , " + K + " , validate.schema" + B.schemaPath + " ";
      }
      G += " , (dataPath || '')";
      if (B.errorPath != "\"\"") {
        G += " + " + B.errorPath;
      }
      var Y0 = I ? "data" + (I - 1 || "") : "parentData";
      var R0 = I ? B.dataPathArr[I] : "parentDataProperty";
      G += " , " + Y0 + " , " + R0 + " , rootData )  ";
      var q0 = G;
      G = n1.pop();
      if (N.errors === false) {
        G += " " + H + " = ";
        if (S) {
          G += "await ";
        }
        G += "" + q0 + "; ";
      } else if (S) {
        u = "customErrors" + Y;
        G += " var " + u + " = null; try { " + H + " = await " + q0 + "; } catch (e) { " + H + " = false; if (e instanceof ValidationError) " + u + " = e.errors; else throw e; } ";
      } else {
        G += " " + u + " = null; " + H + " = " + q0 + "; ";
      }
    }
    if (N.modifying) {
      G += " if (" + Y0 + ") " + K + " = " + Y0 + "[" + R0 + "];";
    }
    G += "" + T;
    if (N.valid) {
      if (F) {
        G += " if (true) { ";
      }
    } else {
      G += " if ( ";
      if (N.valid === undefined) {
        G += " !";
        if (_) {
          G += "" + W1;
        } else {
          G += "" + H;
        }
      } else {
        G += " " + !N.valid + " ";
      }
      G += ") { ";
      V = w.keyword;
      var n1 = n1 || [];
      n1.push(G);
      G = "";
      var n1 = n1 || [];
      n1.push(G);
      G = "";
      if (B.createErrors !== false) {
        G += " { keyword: '" + (V || "custom") + "' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: { keyword: '" + w.keyword + "' } ";
        if (B.opts.messages !== false) {
          G += ` , message: 'should pass "${w.keyword}" keyword validation' `;
        }
        if (B.opts.verbose) {
          G += " , schema: validate.schema" + J + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + K + " ";
        }
        G += " } ";
      } else {
        G += " {} ";
      }
      var H1 = G;
      G = n1.pop();
      if (!B.compositeRule && F) {
        if (B.async) {
          G += " throw new ValidationError([" + H1 + "]); ";
        } else {
          G += " validate.errors = [" + H1 + "]; return false; ";
        }
      } else {
        G += " var err = " + H1 + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
      }
      var m1 = G;
      G = n1.pop();
      if (P) {
        if (N.errors) {
          if (N.errors != "full") {
            G += "  for (var " + o + "=" + z + "; " + o + "<errors; " + o + "++) { var " + m + " = vErrors[" + o + "]; if (" + m + ".dataPath === undefined) " + m + ".dataPath = (dataPath || '') + " + B.errorPath + "; if (" + m + ".schemaPath === undefined) { " + m + ".schemaPath = \"" + X + "\"; } ";
            if (B.opts.verbose) {
              G += " " + m + ".schema = " + C + "; " + m + ".data = " + K + "; ";
            }
            G += " } ";
          }
        } else if (N.errors === false) {
          G += " " + m1 + " ";
        } else {
          G += " if (" + z + " == errors) { " + m1 + " } else {  for (var " + o + "=" + z + "; " + o + "<errors; " + o + "++) { var " + m + " = vErrors[" + o + "]; if (" + m + ".dataPath === undefined) " + m + ".dataPath = (dataPath || '') + " + B.errorPath + "; if (" + m + ".schemaPath === undefined) { " + m + ".schemaPath = \"" + X + "\"; } ";
          if (B.opts.verbose) {
            G += " " + m + ".schema = " + C + "; " + m + ".data = " + K + "; ";
          }
          G += " } } ";
        }
      } else if (_) {
        G += "   var err =   ";
        if (B.createErrors !== false) {
          G += " { keyword: '" + (V || "custom") + "' , dataPath: (dataPath || '') + " + B.errorPath + " , schemaPath: " + B.util.toQuotedString(X) + " , params: { keyword: '" + w.keyword + "' } ";
          if (B.opts.messages !== false) {
            G += ` , message: 'should pass "${w.keyword}" keyword validation' `;
          }
          if (B.opts.verbose) {
            G += " , schema: validate.schema" + J + " , parentSchema: validate.schema" + B.schemaPath + " , data: " + K + " ";
          }
          G += " } ";
        } else {
          G += " {} ";
        }
        G += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
        if (!B.compositeRule && F) {
          if (B.async) {
            G += " throw new ValidationError(vErrors); ";
          } else {
            G += " validate.errors = vErrors; return false; ";
          }
        }
      } else if (N.errors === false) {
        G += " " + m1 + " ";
      } else {
        G += " if (Array.isArray(" + u + ")) { if (vErrors === null) vErrors = " + u + "; else vErrors = vErrors.concat(" + u + "); errors = vErrors.length;  for (var " + o + "=" + z + "; " + o + "<errors; " + o + "++) { var " + m + " = vErrors[" + o + "]; if (" + m + ".dataPath === undefined) " + m + ".dataPath = (dataPath || '') + " + B.errorPath + ";  " + m + ".schemaPath = \"" + X + "\";  ";
        if (B.opts.verbose) {
          G += " " + m + ".schema = " + C + "; " + m + ".data = " + K + "; ";
        }
        G += " } } else { " + m1 + " } ";
      }
      G += " } ";
      if (F) {
        G += " else { ";
      }
    }
    return G;
  };
}