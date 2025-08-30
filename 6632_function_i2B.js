async function i2B(A, B, Q, Z) {
  let I = new URL(A);
  let W = Z?.protocolVersion ?? hP;
  let J;
  if (Z?.metadataUrl) {
    J = new URL(Z.metadataUrl);
  } else {
    let F = j_6(B, I.pathname);
    J = new URL(F, Z?.metadataServerUrl ?? I);
    J.search = I.search;
  }
  let X = await c2B(J, W, Q);
  if (!Z?.metadataUrl && y_6(X, I.pathname)) {
    let F = new URL(`/.well-known/${B}`, I);
    X = await c2B(F, W, Q);
  }
  return X;
}