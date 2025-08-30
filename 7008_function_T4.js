function T4(A, B) {
  if (!A.trim() || !B.trim()) {
    return null;
  }
  let Q = B.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  let Z = new RegExp(`<${Q}(?:\\s+[^>]*)?>([\\s\\S]*?)<\\/${Q}>`, "gi");
  let G;
  let Y = 0;
  let I = 0;
  let W = new RegExp(`<${Q}(?:\\s+[^>]*?)?>`, "gi");
  let J = new RegExp(`<\\/${Q}>`, "gi");
  while ((G = Z.exec(A)) !== null) {
    let X = G[1];
    let F = A.slice(I, G.index);
    Y = 0;
    W.lastIndex = 0;
    while (W.exec(F) !== null) {
      Y++;
    }
    J.lastIndex = 0;
    while (J.exec(F) !== null) {
      Y--;
    }
    if (Y === 0 && X) {
      return X;
    }
    I = G.index + G[0].length;
  }
  return null;
}