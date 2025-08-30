function df1(A, B) {
  let Q = A instanceof Error ? A.message : String(A);
  return `Error reconnecting to ${B}: ${Q}`;
}