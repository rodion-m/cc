function vM5(A) {
  for (let B = A.length - 1; B >= 0; B--) {
    let Q = A[B];
    if (Q && Q.type === "assistant") {
      let G = Q.message.content;
      if (Array.isArray(G)) {
        return G.some(Y => Y.type === "tool_use");
      }
    }
  }
  return false;
}