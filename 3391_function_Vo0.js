A => {
  if (!A) {
    return;
  }
  let {
    stdio: B
  } = A;
  if (B === undefined) {
    return zK1.map(Z => A[Z]);
  }
  if (AbQ(A)) {
    throw new Error(`It's not possible to provide \`stdio\` in combination with one of ${zK1.map(Z => `\`${Z}\``).join(", ")}`);
  }
  if (typeof B === "string") {
    return B;
  }
  if (!Array.isArray(B)) {
    throw new TypeError(`Expected \`stdio\` to be of type \`string\` or \`Array\`, got \`${typeof B}\``);
  }
  let Q = Math.max(B.length, zK1.length);
  return Array.from({
    length: Q
  }, (Z, G) => B[G]);
}