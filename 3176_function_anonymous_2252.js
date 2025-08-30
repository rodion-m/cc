A => B => {
  let Q = t0Q.call(B);
  return A[Q] ||= Q.slice(8, -1).toLowerCase();
}