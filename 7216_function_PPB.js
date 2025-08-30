function PPB(A) {
  if (A === "Local") {
    return "project (local)";
  }
  return A.toLowerCase();
}