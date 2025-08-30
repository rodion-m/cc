function m2B({
  requestedResource: A,
  configuredResource: B
}) {
  let Q = typeof A === "string" ? new URL(A) : new URL(A.href);
  let Z = typeof B === "string" ? new URL(B) : new URL(B.href);
  if (Q.origin !== Z.origin) {
    return false;
  }
  if (Q.pathname.length < Z.pathname.length) {
    return false;
  }
  let G = Q.pathname.endsWith("/") ? Q.pathname : Q.pathname + "/";
  let Y = Z.pathname.endsWith("/") ? Z.pathname : Z.pathname + "/";
  return G.startsWith(Y);
}