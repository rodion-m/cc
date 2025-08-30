function FO5(A, B, Q, Z) {
  let G = Z === "single";
  let Y = X0B({
    filePath: A,
    oldContent: B,
    newContent: Q,
    singleHunk: G
  });
  if (Y.length === 0) {
    return [];
  }
  if (G && Y.length > 1) {
    w1(new Error(`Unexpected number of hunks: ${Y.length}. Expected 1 hunk.`));
  }
  return D0B(Y);
}