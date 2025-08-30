refinement(A, B) {
    return this._refinement((Q, Z) => {
      if (!A(Q)) {
        Z.addIssue(typeof B === "function" ? B(Q, Z) : B);
        return false;
      } else {
        return true;
      }
    });
  }