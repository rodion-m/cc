(A, B, Q, Z) => {
  if (Q === "length" || Q === "prototype") {
    return;
  }
  if (Q === "arguments" || Q === "caller") {
    return;
  }
  let G = Object.getOwnPropertyDescriptor(A, Q);
  let Y = Object.getOwnPropertyDescriptor(B, Q);
  if (!fvQ(G, Y) && Z) {
    return;
  }
  Object.defineProperty(A, Q, Y);
}