function P7(A, B) {
  let Q = B ?? BA() ?? M1().cwd();
  if (typeof A !== "string") {
    throw new TypeError(`Path must be a string, received ${typeof A}`);
  }
  if (typeof Q !== "string") {
    throw new TypeError(`Base directory must be a string, received ${typeof Q}`);
  }
  if (A.includes("\0") || Q.includes("\0")) {
    throw new Error("Path contains null bytes");
  }
  let Z = A.trim();
  if (!Z) {
    return sJA(Q);
  }
  if (Z === "~") {
    return aJA();
  }
  if (Z.startsWith("~/")) {
    return XZ9(aJA(), Z.slice(2));
  }
  if (JZ9(Z)) {
    return sJA(Z);
  }
  return FZ9(Q, Z);
}