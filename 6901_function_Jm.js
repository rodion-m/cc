function Jm(A, B, {
  target: Q = "stdout",
  ...Z
} = {}) {
  if (!A_1.default[Q]) {
    if (Z.fallback === false) {
      return A;
    }
    if (typeof Z.fallback === "function") {
      return Z.fallback(A, B);
    } else {
      return `${A} (​${B}​)`;
    }
  }
  return MQB.link(A, B);
}