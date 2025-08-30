A => {
  if (typeof A !== "string" || mbQ.test(A)) {
    return A;
  }
  return `"${A.replaceAll("\"", "\\\"")}"`;
}