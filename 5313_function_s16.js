(A, B) => {
  let Q = [];
  let Z = A - B;
  let G = A + B;
  for (let Y = Z; Y <= G; Y++) {
    Q.push(Y);
  }
  return Q;
}