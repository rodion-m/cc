(IB7, AAB) => {
  var ty1 = ry1();
  var Ak1 = Qm();
  var t0B = oy1();
  var Yk6 = ez0();
  var o0B = AD0();
  var Ik6 = Ak1.ucs2length;
  var Wk6 = cy1();
  var Jk6 = t0B.Validation;
  AAB.exports = BD0;
  function BD0(A, B, Q, Z) {
    var G = this;
    var Y = this._opts;
    var I = [undefined];
    var W = {};
    var J = [];
    var X = {};
    var F = [];
    var V = {};
    var K = [];
    B = B || {
      schema: A,
      refVal: I,
      refs: W
    };
    var H = Xk6.call(this, A, B, Z);
    var z = this._compilations[H.index];
    if (H.compiling) {
      return z.callValidate = N;
    }
    var D = this._formats;
    var C = this.RULES;
    try {
      var w = T(A, B, Q, Z);
      z.validate = w;
      var L = z.callValidate;
      if (L) {
        L.schema = w.schema;
        L.errors = null;
        L.refs = w.refs;
        L.refVal = w.refVal;
        L.root = w.root;
        L.$async = w.$async;
        if (Y.sourceCode) {
          L.source = w.source;
        }
      }
      return w;
    } finally {
      Fk6.call(this, A, B, Z);
    }
    function N() {
      var m = z.validate;
      var S = m.apply(this, arguments);
      N.errors = m.errors;
      return S;
    }
    function T(m, S, a, W1) {
      var I1 = !S || S && S.schema == m;
      if (S.schema != B.schema) {
        return BD0.call(G, m, S, a, W1);
      }
      var P1 = m.$async === true;
      var n1 = o0B({
        isTop: true,
        schema: m,
        isRoot: I1,
        baseId: W1,
        root: S,
        schemaPath: "",
        errSchemaPath: "#",
        errorPath: "\"\"",
        MissingRefError: t0B.MissingRef,
        RULES: C,
        validate: o0B,
        util: Ak1,
        resolve: ty1,
        resolveRef: M,
        usePattern: l,
        useDefault: u,
        useCustomRule: o,
        opts: Y,
        formats: D,
        logger: G.logger,
        self: G
      });
      n1 = ey1(I, Hk6) + ey1(J, Vk6) + ey1(F, Kk6) + ey1(K, zk6) + n1;
      if (Y.processCode) {
        n1 = Y.processCode(n1, m);
      }
      var Y0;
      try {
        var R0 = new Function("self", "RULES", "formats", "root", "refVal", "defaults", "customRules", "equal", "ucs2length", "ValidationError", n1);
        Y0 = R0(G, C, D, B, I, F, K, Wk6, Ik6, Jk6);
        I[0] = Y0;
      } catch (q0) {
        G.logger.error("Error compiling schema, function code:", n1);
        throw q0;
      }
      Y0.schema = m;
      Y0.errors = null;
      Y0.refs = W;
      Y0.refVal = I;
      Y0.root = I1 ? Y0 : S;
      if (P1) {
        Y0.$async = true;
      }
      if (Y.sourceCode === true) {
        Y0.source = {
          code: n1,
          patterns: J,
          defaults: F
        };
      }
      return Y0;
    }
    function M(m, S, a) {
      S = ty1.url(m, S);
      var W1 = W[S];
      var I1;
      var P1;
      if (W1 !== undefined) {
        I1 = I[W1];
        P1 = "refVal[" + W1 + "]";
        return j(I1, P1);
      }
      if (!a && B.refs) {
        var n1 = B.refs[S];
        if (n1 !== undefined) {
          I1 = B.refVal[n1];
          P1 = P(S, I1);
          return j(I1, P1);
        }
      }
      P1 = P(S);
      var Y0 = ty1.call(G, T, B, S);
      if (Y0 === undefined) {
        var R0 = Q && Q[S];
        if (R0) {
          Y0 = ty1.inlineRef(R0, Y.inlineRefs) ? R0 : BD0.call(G, R0, B, Q, m);
        }
      }
      if (Y0 === undefined) {
        _(S);
      } else {
        b(S, Y0);
        return j(Y0, P1);
      }
    }
    function P(m, S) {
      var a = I.length;
      I[a] = S;
      W[m] = a;
      return "refVal" + a;
    }
    function _(m) {
      delete W[m];
    }
    function b(m, S) {
      var a = W[m];
      I[a] = S;
    }
    function j(m, S) {
      if (typeof m == "object" || typeof m == "boolean") {
        return {
          code: S,
          schema: m,
          inline: true
        };
      } else {
        return {
          code: S,
          $async: m && !!m.$async
        };
      }
    }
    function l(m) {
      var S = X[m];
      if (S === undefined) {
        S = X[m] = J.length;
        J[S] = m;
      }
      return "pattern" + S;
    }
    function u(m) {
      switch (typeof m) {
        case "boolean":
        case "number":
          return "" + m;
        case "string":
          return Ak1.toQuotedString(m);
        case "object":
          if (m === null) {
            return "null";
          }
          var S = Yk6(m);
          var a = V[S];
          if (a === undefined) {
            a = V[S] = F.length;
            F[a] = m;
          }
          return "default" + a;
      }
    }
    function o(m, S, a, W1) {
      if (G._opts.validateSchema !== false) {
        var I1 = m.definition.dependencies;
        if (I1 && !I1.every(function (I0) {
          return Object.prototype.hasOwnProperty.call(a, I0);
        })) {
          throw new Error("parent schema must have all required keywords: " + I1.join(","));
        }
        var P1 = m.definition.validateSchema;
        if (P1) {
          var n1 = P1(S);
          if (!n1) {
            var Y0 = "keyword schema is invalid: " + G.errorsText(P1.errors);
            if (G._opts.validateSchema == "log") {
              G.logger.error(Y0);
            } else {
              throw new Error(Y0);
            }
          }
        }
      }
      var R0 = m.definition.compile;
      var q0 = m.definition.inline;
      var H1 = m.definition.macro;
      var m1;
      if (R0) {
        m1 = R0.call(G, S, a, W1);
      } else if (H1) {
        m1 = H1.call(G, S, a, W1);
        if (Y.validateSchema !== false) {
          G.validateSchema(m1, true);
        }
      } else if (q0) {
        m1 = q0.call(G, W1, m.keyword, S, a);
      } else {
        m1 = m.definition.validate;
        if (!m1) {
          return;
        }
      }
      if (m1 === undefined) {
        throw new Error("custom keyword \"" + m.keyword + "\"failed to compile");
      }
      var k1 = K.length;
      K[k1] = m1;
      return {
        code: "customRule" + k1,
        validate: m1
      };
    }
  }
  function Xk6(A, B, Q) {
    var Z = e0B.call(this, A, B, Q);
    if (Z >= 0) {
      return {
        index: Z,
        compiling: true
      };
    }
    Z = this._compilations.length;
    this._compilations[Z] = {
      schema: A,
      root: B,
      baseId: Q
    };
    return {
      index: Z,
      compiling: false
    };
  }
  function Fk6(A, B, Q) {
    var Z = e0B.call(this, A, B, Q);
    if (Z >= 0) {
      this._compilations.splice(Z, 1);
    }
  }
  function e0B(A, B, Q) {
    for (var Z = 0; Z < this._compilations.length; Z++) {
      var G = this._compilations[Z];
      if (G.schema == A && G.root == B && G.baseId == Q) {
        return Z;
      }
    }
    return -1;
  }
  function Vk6(A, B) {
    return "var pattern" + A + " = new RegExp(" + Ak1.toQuotedString(B[A]) + ");";
  }
  function Kk6(A) {
    return "var default" + A + " = defaults[" + A + "];";
  }
  function Hk6(A, B) {
    if (B[A] === undefined) {
      return "";
    } else {
      return "var refVal" + A + " = refVal[" + A + "];";
    }
  }
  function zk6(A) {
    return "var customRule" + A + " = customRules[" + A + "];";
  }
  function ey1(A, B) {
    if (!A.length) {
      return "";
    }
    var Q = "";
    for (var Z = 0; Z < A.length; Z++) {
      Q += B(Z, A);
    }
    return Q;
  }
}