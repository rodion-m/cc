partsMatch(A, B, Q = false) {
    let Z = 0;
    let G = 0;
    let Y = [];
    let I = "";
    while (Z < A.length && G < B.length) {
      if (A[Z] === B[G]) {
        Y.push(I === "b" ? B[G] : A[Z]);
        Z++;
        G++;
      } else if (Q && A[Z] === "**" && B[G] === A[Z + 1]) {
        Y.push(A[Z]);
        Z++;
      } else if (Q && B[G] === "**" && A[Z] === B[G + 1]) {
        Y.push(B[G]);
        G++;
      } else if (A[Z] === "*" && B[G] && (this.options.dot || !B[G].startsWith(".")) && B[G] !== "**") {
        if (I === "b") {
          return false;
        }
        I = "a";
        Y.push(A[Z]);
        Z++;
        G++;
      } else if (B[G] === "*" && A[Z] && (this.options.dot || !A[Z].startsWith(".")) && A[Z] !== "**") {
        if (I === "a") {
          return false;
        }
        I = "b";
        Y.push(B[G]);
        Z++;
        G++;
      } else {
        return false;
      }
    }
    return A.length === B.length && Y;
  }