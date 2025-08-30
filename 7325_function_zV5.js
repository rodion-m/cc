function zV5(A) {
  let B = {};
  A.forEach(Q => {
    if (!Q.path) {
      B[""] = Q.message;
      return;
    }
    let Z = Q.path.split(".");
    let G = Q.path;
    if (Q.invalidValue !== null && Q.invalidValue !== undefined && Z.length > 0) {
      let Y = [];
      for (let I = 0; I < Z.length; I++) {
        let W = Z[I];
        if (!W) {
          continue;
        }
        let J = parseInt(W, 10);
        if (!isNaN(J) && I === Z.length - 1) {
          let X;
          if (typeof Q.invalidValue === "string") {
            X = `"${Q.invalidValue}"`;
          } else if (Q.invalidValue === null) {
            X = "null";
          } else if (Q.invalidValue === undefined) {
            X = "undefined";
          } else {
            X = String(Q.invalidValue);
          }
          Y.push(X);
        } else {
          Y.push(W);
        }
      }
      G = Y.join(".");
    }
    iu1(B, G, Q.message, Object);
  });
  return B;
}