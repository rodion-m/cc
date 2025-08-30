(gB7, w2B) => {
  var Sk6 = /^[a-z_$][a-z0-9_$-]*$/i;
  var jk6 = C2B();
  var yk6 = $2B();
  w2B.exports = {
    add: kk6,
    get: _k6,
    remove: xk6,
    validate: JD0
  };
  function kk6(A, B) {
    var Q = this.RULES;
    if (Q.keywords[A]) {
      throw new Error("Keyword " + A + " is already defined");
    }
    if (!Sk6.test(A)) {
      throw new Error("Keyword " + A + " is not a valid identifier");
    }
    if (B) {
      this.validateKeyword(B, true);
      var Z = B.type;
      if (Array.isArray(Z)) {
        for (var G = 0; G < Z.length; G++) {
          I(A, Z[G], B);
        }
      } else {
        I(A, Z, B);
      }
      var Y = B.metaSchema;
      if (Y) {
        if (B.$data && this._opts.$data) {
          Y = {
            anyOf: [Y, {
              $ref: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#"
            }]
          };
        }
        B.validateSchema = this.compile(Y, true);
      }
    }
    Q.keywords[A] = Q.all[A] = true;
    function I(W, J, X) {
      var F;
      for (var V = 0; V < Q.length; V++) {
        var K = Q[V];
        if (K.type == J) {
          F = K;
          break;
        }
      }
      if (!F) {
        F = {
          type: J,
          rules: []
        };
        Q.push(F);
      }
      var H = {
        keyword: W,
        definition: X,
        custom: true,
        code: jk6,
        implements: X.implements
      };
      F.rules.push(H);
      Q.custom[W] = H;
    }
    return this;
  }
  function _k6(A) {
    var B = this.RULES.custom[A];
    if (B) {
      return B.definition;
    } else {
      return this.RULES.keywords[A] || false;
    }
  }
  function xk6(A) {
    var B = this.RULES;
    delete B.keywords[A];
    delete B.all[A];
    delete B.custom[A];
    for (var Q = 0; Q < B.length; Q++) {
      var Z = B[Q].rules;
      for (var G = 0; G < Z.length; G++) {
        if (Z[G].keyword == A) {
          Z.splice(G, 1);
          break;
        }
      }
    }
    return this;
  }
  function JD0(A, B) {
    JD0.errors = null;
    var Q = this._validateKeyword = this._validateKeyword || this.compile(yk6, true);
    if (Q(A)) {
      return true;
    }
    JD0.errors = Q.errors;
    if (B) {
      throw new Error("custom keyword definition is invalid: " + this.errorsText(Q.errors));
    } else {
      return false;
    }
  }
}