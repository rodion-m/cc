function cj6(A, B, Q) {
  if (A.length === B.length && A.every((W, J) => {
    let X = B[J];
    return X !== undefined && W.old_string === X.old_string && W.new_string === X.new_string && W.replace_all === X.replace_all;
  })) {
    return true;
  }
  let Z = null;
  let G = null;
  let Y = null;
  let I = null;
  try {
    Z = fP({
      filePath: "temp",
      fileContents: Q,
      edits: A
    });
  } catch (W) {
    G = W instanceof Error ? W.message : String(W);
  }
  try {
    Y = fP({
      filePath: "temp",
      fileContents: Q,
      edits: B
    });
  } catch (W) {
    I = W instanceof Error ? W.message : String(W);
  }
  if (G !== null && I !== null) {
    return G === I;
  }
  if (G !== null || I !== null) {
    return false;
  }
  return Z.updatedFile === Y.updatedFile;
}