function lb6(A) {
  let B = [];
  let Q = [];
  for (let Z = A.length - 1; Z >= 0; Z--) {
    let G = A[Z];
    if (G.type === "attachment") {
      Q.unshift(G);
    } else if ((G.type === "assistant" || G.type === "user" && Array.isArray(G.message.content) && G.message.content[0]?.type === "tool_result") && Q.length > 0) {
      B.unshift(G, ...Q);
      Q.length = 0;
    } else {
      B.unshift(G);
    }
  }
  B.unshift(...Q);
  return B;
}