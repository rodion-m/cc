(A, B, Q, Z, G, Y) => {
  let I = Object.create(ey0);
  P0.toFlatObject(A, I, function W(J) {
    return J !== Error.prototype;
  }, W => {
    return W !== "isAxiosError";
  });
  sc.call(I, A.message, B, Q, Z, G);
  I.cause = A;
  I.name = A.name;
  if (Y) {
    Object.assign(I, Y);
  }
  return I;
}