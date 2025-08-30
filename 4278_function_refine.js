refine(A, B) {
    let Q = Z => {
      if (typeof B === "string" || typeof B === "undefined") {
        return {
          message: B
        };
      } else if (typeof B === "function") {
        return B(Z);
      } else {
        return B;
      }
    };
    return this._refinement((Z, G) => {
      let Y = A(Z);
      let I = () => G.addIssue({
        code: aA.custom,
        ...Q(Z)
      });
      if (typeof Promise !== "undefined" && Y instanceof Promise) {
        return Y.then(W => {
          if (!W) {
            I();
            return false;
          } else {
            return true;
          }
        });
      }
      if (!Y) {
        I();
        return false;
      } else {
        return true;
      }
    });
  }