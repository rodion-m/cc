function by(A) {
  let B = To1(A);
  if (!B) {
    return "unknown";
  }
  return kVA.getLanguage(B.slice(1))?.name ?? "unknown";
}