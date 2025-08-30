function N1B(A, B, Q = []) {
  let Z = [];
  let G = false;
  for (let Y = 0; Y < A.length; Y++) {
    let I = A[Y];
    if (!I) {
      continue;
    }
    if (I.startsWith("-")) {
      let W = I.split("=")[0];
      if (W && ["-e", "--regexp", "-f", "--file"].includes(W)) {
        G = true;
      }
      if (W && B.has(W) && !I.includes("=")) {
        Y++;
      }
      continue;
    }
    if (!G) {
      G = true;
      continue;
    }
    Z.push(I);
  }
  if (Z.length > 0) {
    return Z;
  } else {
    return Q;
  }
}