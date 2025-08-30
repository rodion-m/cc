function Qb6(A) {
  if (typeof A !== "string") {
    return A;
  }
  return A.replaceAll("[NUM]", "1").replaceAll("[DURATION]", "100").replaceAll("[CWD]", BA());
}