a29 => {
  var n29 = F5A();
  a29.operation = function (A) {
    var B = a29.timeouts(A);
    return new n29(B, {
      forever: A && A.forever,
      unref: A && A.unref,
      maxRetryTime: A && A.maxRetryTime
    });
  };
  a29.timeouts = function (A) {
    if (A instanceof Array) {
      return [].concat(A);
    }
    var B = {
      retries: 10,
      factor: 2,
      minTimeout: 1000,
      maxTimeout: Infinity,
      randomize: false
    };
    for (var Q in A) {
      B[Q] = A[Q];
    }
    if (B.minTimeout > B.maxTimeout) {
      throw new Error("minTimeout is greater than maxTimeout");
    }
    var Z = [];
    for (var G = 0; G < B.retries; G++) {
      Z.push(this.createTimeout(G, B));
    }
    if (A && A.forever && !Z.length) {
      Z.push(this.createTimeout(G, B));
    }
    Z.sort(function (Y, I) {
      return Y - I;
    });
    return Z;
  };
  a29.createTimeout = function (A, B) {
    var Q = B.randomize ? Math.random() + 1 : 1;
    var Z = Math.round(Q * B.minTimeout * Math.pow(B.factor, A));
    Z = Math.min(Z, B.maxTimeout);
    return Z;
  };
  a29.wrap = function (A, B, Q) {
    if (B instanceof Array) {
      Q = B;
      B = null;
    }
    if (!Q) {
      Q = [];
      for (var Z in A) {
        if (typeof A[Z] === "function") {
          Q.push(Z);
        }
      }
    }
    for (var G = 0; G < Q.length; G++) {
      var Y = Q[G];
      var I = A[Y];
      A[Y] = function W(J) {
        var X = a29.operation(B);
        var F = Array.prototype.slice.call(arguments, 1);
        var V = F.pop();
        F.push(function (K) {
          if (X.retry(K)) {
            return;
          }
          if (K) {
            arguments[0] = X.mainError();
          }
          V.apply(this, arguments);
        });
        X.attempt(function () {
          J.apply(A, F);
        });
      }.bind(A, I);
      A[Y].options = B;
    }
  };
}