function bZ1(A) {
  let B = A.headers.get("WWW-Authenticate");
  if (!B) {
    return;
  }
  let [Q, Z] = B.split(" ");
  if (Q.toLowerCase() !== "bearer" || !Z) {
    return;
  }
  let Y = /resource_metadata="([^"]*)"/.exec(B);
  if (!Y) {
    return;
  }
  try {
    return new URL(Y[1]);
  } catch (I) {
    return;
  }
}