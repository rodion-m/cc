function GQ1(A, B) {
  return A instanceof Error && A.message === B;
}