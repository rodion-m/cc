function xI0(A, B = 1, Q = {}) {
  let {
    indent: Z = " ",
    includeEmptyLines: G = false
  } = Q;
  if (typeof A !== "string") {
    throw new TypeError(`Expected \`input\` to be a \`string\`, got \`${typeof A}\``);
  }
  if (typeof B !== "number") {
    throw new TypeError(`Expected \`count\` to be a \`number\`, got \`${typeof B}\``);
  }
  if (B < 0) {
    throw new RangeError(`Expected \`count\` to be at least 0, got \`${B}\``);
  }
  if (typeof Z !== "string") {
    throw new TypeError(`Expected \`options.indent\` to be a \`string\`, got \`${typeof Z}\``);
  }
  if (B === 0) {
    return A;
  }
  let Y = G ? /^/gm : /^(?!\s*$)/gm;
  return A.replace(Y, Z.repeat(B));
}