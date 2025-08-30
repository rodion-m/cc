function JF(A) {
  if (typeof A !== "string") {
    throw new TypeError(`Expected a \`string\`, got \`${typeof A}\``);
  }
  return A.replace(zt4, "");
}