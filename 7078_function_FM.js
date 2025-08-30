function FM(A) {
  cC0.add(A);
  return () => cC0.delete(A);
}