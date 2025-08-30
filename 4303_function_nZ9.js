function nZ9(A, B) {
  if (!xZ9.test(A)) {
    return false;
  }
  try {
    let [Q] = A.split(".");
    if (!Q) {
      return false;
    }
    let Z = Q.replace(/-/g, "+").replace(/_/g, "/").padEnd(Q.length + (4 - Q.length % 4) % 4, "=");
    let G = JSON.parse(atob(Z));
    if (typeof G !== "object" || G === null) {
      return false;
    }
    if ("typ" in G && G?.typ !== "JWT") {
      return false;
    }
    if (!G.alg) {
      return false;
    }
    if (B && G.alg !== B) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}