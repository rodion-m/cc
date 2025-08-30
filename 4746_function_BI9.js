function BI9(A) {
  if (typeof A !== "string") {
    throw new Error("string expected");
  }
  A = X6.normalize(A);
  A = A.replace(/\\/g, "/");
  let B = false;
  if (A.startsWith("//")) {
    B = true;
  }
  let Q = /\/\//;
  while (A.match(Q)) {
    A = A.replace(Q, "/");
  }
  if (B) {
    A = "/" + A;
  }
  return A;
}