function ks1(A, {
  suffix: B = "nodejs"
} = {}) {
  if (typeof A !== "string") {
    throw new TypeError(`Expected a string, got ${typeof A}`);
  }
  if (B) {
    A += `-${B}`;
  }
  if (js1.platform === "darwin") {
    return MB9(A);
  }
  if (js1.platform === "win32") {
    return OB9(A);
  }
  return RB9(A);
}