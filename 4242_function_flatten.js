flatten(A = B => B.message) {
    let B = {};
    let Q = [];
    for (let Z of this.issues) {
      if (Z.path.length > 0) {
        let G = Z.path[0];
        B[G] = B[G] || [];
        B[G].push(A(Z));
      } else {
        Q.push(A(Z));
      }
    }
    return {
      formErrors: Q,
      fieldErrors: B
    };
  }