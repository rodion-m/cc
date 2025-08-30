function _S6(A, B, Q) {
  let Z = kS6(A);
  if (Z.length === 0) {
    return {
      behavior: "passthrough",
      message: "Empty command - no paths to validate"
    };
  }
  let [G, ...Y] = Z;
  if (!G || !PS6.includes(G)) {
    return {
      behavior: "passthrough",
      message: `Command '${G}' is not a path-restricted command`
    };
  }
  return yS6(G)(Y, B, Q);
}