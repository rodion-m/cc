function u2B(A) {
  let B = typeof A === "string" ? new URL(A) : new URL(A.href);
  B.hash = "";
  return B;
}