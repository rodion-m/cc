A => {
  let B = new URL(A);
  return B.protocol !== "javascript:" && B.protocol !== "data:" && B.protocol !== "vbscript:";
}