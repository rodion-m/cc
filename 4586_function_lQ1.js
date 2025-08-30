function lQ1(A) {
  if (!A) {
    return "local";
  }
  if (!gr1.options.includes(A)) {
    throw new Error(`Invalid scope: ${A}. Must be one of: ${gr1.options.join(", ")}`);
  }
  return A;
}