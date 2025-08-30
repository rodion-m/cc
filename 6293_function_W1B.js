async function W1B(A, B, {
  isNonInteractiveSession: Q,
  maxSizeBytes: Z = Cy1,
  maxTokens: G = X1B
}) {
  if (!Dy1.has(B) && A.length > Z) {
    throw new Error(tH0(A.length, Z));
  }
  let Y = f3(A);
  if (!Y || Y <= G / 4) {
    return;
  }
  let I = await I1B(A, Q);
  if (I && I > G) {
    throw new Uy1(I, G);
  }
}