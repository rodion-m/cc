function WvB(A) {
  try {
    if (!A) {
      return {};
    }
    let B = {};
    let Q = A.split(/^## /gm).slice(1);
    for (let Z of Q) {
      let G = Z.trim().split(`
`);
      if (G.length === 0) {
        continue;
      }
      let Y = G[0];
      if (!Y) {
        continue;
      }
      let I = Y.split(" - ")[0]?.trim() || "";
      if (!I) {
        continue;
      }
      let W = G.slice(1).filter(J => J.trim().startsWith("- ")).map(J => J.trim().substring(2).trim()).filter(Boolean);
      if (W.length > 0) {
        B[I] = W;
      }
    }
    return B;
  } catch (B) {
    w1(B instanceof Error ? B : new Error("Failed to parse changelog"));
    return {};
  }
}