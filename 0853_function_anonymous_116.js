Xh0 => {
  Object.defineProperty(Xh0, "__esModule", {
    value: true
  });
  var gd1 = rD();
  var L8Q = y21();
  function M8Q(A, B, Q = 250, Z, G, Y, I) {
    if (!Y.exception || !Y.exception.values || !I || !gd1.isInstanceOf(I.originalException, Error)) {
      return;
    }
    let W = Y.exception.values.length > 0 ? Y.exception.values[Y.exception.values.length - 1] : undefined;
    if (W) {
      Y.exception.values = O8Q(ud1(A, B, G, I.originalException, Z, Y.exception.values, W, 0), Q);
    }
  }
  function ud1(A, B, Q, Z, G, Y, I, W) {
    if (Y.length >= Q + 1) {
      return Y;
    }
    let J = [...Y];
    if (gd1.isInstanceOf(Z[G], Error)) {
      Wh0(I, W);
      let X = A(B, Z[G]);
      let F = J.length;
      Jh0(X, G, F, W);
      J = ud1(A, B, Q, Z[G], G, [X, ...J], X, F);
    }
    if (Array.isArray(Z.errors)) {
      Z.errors.forEach((X, F) => {
        if (gd1.isInstanceOf(X, Error)) {
          Wh0(I, W);
          let V = A(B, X);
          let K = J.length;
          Jh0(V, `errors[${F}]`, K, W);
          J = ud1(A, B, Q, X, G, [V, ...J], V, K);
        }
      });
    }
    return J;
  }
  function Wh0(A, B) {
    A.mechanism = A.mechanism || {
      type: "generic",
      handled: true
    };
    A.mechanism = {
      ...A.mechanism,
      ...(A.type === "AggregateError" && {
        is_exception_group: true
      }),
      exception_id: B
    };
  }
  function Jh0(A, B, Q, Z) {
    A.mechanism = A.mechanism || {
      type: "generic",
      handled: true
    };
    A.mechanism = {
      ...A.mechanism,
      type: "chained",
      source: B,
      exception_id: Q,
      parent_id: Z
    };
  }
  function O8Q(A, B) {
    return A.map(Q => {
      if (Q.value) {
        Q.value = L8Q.truncate(Q.value, B);
      }
      return Q;
    });
  }
  Xh0.applyAggregateErrorsToEvent = M8Q;
}