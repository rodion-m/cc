(vB7, H2B) => {
  var Tk6 = oy1().MissingRef;
  H2B.exports = K2B;
  function K2B(A, B, Q) {
    var Z = this;
    if (typeof this._opts.loadSchema != "function") {
      throw new Error("options.loadSchema should be a function");
    }
    if (typeof B == "function") {
      Q = B;
      B = undefined;
    }
    var G = Y(A).then(function () {
      var W = Z._addSchema(A, undefined, B);
      return W.validate || I(W);
    });
    if (Q) {
      G.then(function (W) {
        Q(null, W);
      }, Q);
    }
    return G;
    function Y(W) {
      var J = W.$schema;
      if (J && !Z.getSchema(J)) {
        return K2B.call(Z, {
          $ref: J
        }, true);
      } else {
        return Promise.resolve();
      }
    }
    function I(W) {
      try {
        return Z._compile(W);
      } catch (X) {
        if (X instanceof Tk6) {
          return J(X);
        }
        throw X;
      }
      function J(X) {
        var F = X.missingSchema;
        if (H(F)) {
          throw new Error("Schema " + F + " is loaded but " + X.missingRef + " cannot be resolved");
        }
        var V = Z._loadingSchemas[F];
        if (!V) {
          V = Z._loadingSchemas[F] = Z._opts.loadSchema(F);
          V.then(K, K);
        }
        return V.then(function (z) {
          if (!H(F)) {
            return Y(z).then(function () {
              if (!H(F)) {
                Z.addSchema(z, F, undefined, B);
              }
            });
          }
        }).then(function () {
          return I(W);
        });
        function K() {
          delete Z._loadingSchemas[F];
        }
        function H(z) {
          return Z._refs[z] || Z._schemas[z];
        }
      }
    }
  }
}