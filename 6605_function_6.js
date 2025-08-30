async function $_6(A) {
  let Q = "";
  let Z = await E_6(A);
  for (let G = 0; G < A; G++) {
    let Y = Z[G] % 66;
    Q += "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-._~"[Y];
  }
  return Q;
}