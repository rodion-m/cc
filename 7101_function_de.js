function de(A) {
  return A.filter(B => B.data?.type !== "running_hook");
}