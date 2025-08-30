function lS6(A, B) {
  switch (B) {
    case "none":
      return false;
    case "number":
      return /^\d+$/.test(A);
    case "string":
      return A.length > 0;
    case "char":
      return A.length === 1;
    case "{}":
      return A === "{}";
    case "EOF":
      return A === "EOF";
    default:
      return false;
  }
}