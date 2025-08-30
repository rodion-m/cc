(A, B) => {
  let Q;
  while (Q !== B) {
    A.push(RB1.join(B, "node_modules/.bin"));
    Q = B;
    B = RB1.resolve(B, "..");
  }
}