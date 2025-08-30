function saB(A) {
  if (A != null) {
    try {
      return aaB.call(A);
    } catch (B) {}
    try {
      return A + "";
    } catch (B) {}
  }
  return "";
}