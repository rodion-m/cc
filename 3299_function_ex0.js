(A, [B, Q]) => {
  A.on("end", Q).on("error", Q);
  return B;
}