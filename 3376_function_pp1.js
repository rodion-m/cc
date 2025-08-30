function pp1(A, B, {
  ignoreNonConfigurable: Q = false
} = {}) {
  let {
    name: Z
  } = A;
  for (let G of Reflect.ownKeys(B)) {
    bvQ(A, B, G, Q);
  }
  hvQ(A, B);
  dvQ(A, B, Z);
  return A;
}