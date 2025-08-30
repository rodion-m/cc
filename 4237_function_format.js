format(A) {
    let B = A || function (G) {
      return G.message;
    };
    let Q = {
      _errors: []
    };
    let Z = G => {
      for (let Y of G.issues) {
        if (Y.code === "invalid_union") {
          Y.unionErrors.map(Z);
        } else if (Y.code === "invalid_return_type") {
          Z(Y.returnTypeError);
        } else if (Y.code === "invalid_arguments") {
          Z(Y.argumentsError);
        } else if (Y.path.length === 0) {
          Q._errors.push(B(Y));
        } else {
          let I = Q;
          let W = 0;
          while (W < Y.path.length) {
            let J = Y.path[W];
            if (W !== Y.path.length - 1) {
              I[J] = I[J] || {
                _errors: []
              };
            } else {
              I[J] = I[J] || {
                _errors: []
              };
              I[J]._errors.push(B(Y));
            }
            I = I[J];
            W++;
          }
        }
      }
    };
    Z(this);
    return Q;
  }