function hC0(A) {
  if (!A) {
    return null;
  }
  let B = {};
  let Q = Object.keys(A).sort();
  for (let Z of Q) {
    let G = A[Z];
    if (!G) {
      continue;
    }
    let Y = [...G].sort((I, W) => {
      let J = I.matcher || "";
      let X = W.matcher || "";
      return J.localeCompare(X);
    });
    B[Z] = Y.map(I => ({
      matcher: I.matcher,
      hooks: [...I.hooks].sort((W, J) => W.command.localeCompare(J.command))
    }));
  }
  return B;
}