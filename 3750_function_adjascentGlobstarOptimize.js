adjascentGlobstarOptimize(A) {
    return A.map(B => {
      let Q = -1;
      while ((Q = B.indexOf("**", Q + 1)) !== -1) {
        let Z = Q;
        while (B[Z + 1] === "**") {
          Z++;
        }
        if (Z !== Q) {
          B.splice(Q, Z - Q);
        }
      }
      return B;
    });
  }