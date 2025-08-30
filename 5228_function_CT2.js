(A, B) => {
  if (A === B) {
    return;
  }
  if (!A) {
    return B;
  }
  let Q = {};
  let Z = false;
  for (let G of Object.keys(A)) {
    if (B ? !Object.hasOwn(B, G) : true) {
      Q[G] = undefined;
      Z = true;
    }
  }
  if (B) {
    for (let G of Object.keys(B)) {
      if (B[G] !== A[G]) {
        Q[G] = B[G];
        Z = true;
      }
    }
  }
  if (Z) {
    return Q;
  } else {
    return undefined;
  }
}