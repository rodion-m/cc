function sJ4(A) {
  let B = aJ4();
  if (!B) {
    return false;
  }
  if (B === "*") {
    return true;
  }
  try {
    let Q = new URL(A);
    let Z = Q.hostname.toLowerCase();
    let G = Q.port || (Q.protocol === "https:" ? "443" : "80");
    let Y = `${Z}:${G}`;
    return B.split(/[,\s]+/).filter(Boolean).some(W => {
      W = W.toLowerCase().trim();
      if (W.includes(":")) {
        return Y === W;
      }
      if (W.startsWith(".")) {
        let J = W;
        return Z === W.substring(1) || Z.endsWith(J);
      }
      return Z === W;
    });
  } catch {
    return false;
  }
}