function xy(A, B, Q, Z) {
  let G = B;
  if (Z === "CRLF") {
    G = B.split(`
`).join(`\r
`);
  }
  NN(A, G, {
    encoding: Q
  });
}