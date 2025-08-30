(A, B) => {
  let Z = (A && A[Symbol.iterator]).call(A);
  let G;
  while ((G = Z.next()) && !G.done) {
    let Y = G.value;
    B.call(A, Y[0], Y[1]);
  }
}