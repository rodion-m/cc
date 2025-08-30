function Q9B(A, B) {
  let Q = [];
  let Z = [];
  for (let G of A) {
    if (db6(G)) {
      Z.push(G);
    }
    if (G.type === "user" && Array.isArray(G.message.content) && G.message.content[0]?.type === "tool_result") {
      let Y = G.message.content[0]?.tool_use_id;
      let I = Z.find(W => W.message.content[0]?.id === Y);
      if (I) {
        Q.splice(Q.indexOf(I) + 1, 0, G);
        continue;
      }
    } else {
      Q.push(G);
    }
  }
  for (let G of B) {
    Q.push(G);
  }
  return Q;
}