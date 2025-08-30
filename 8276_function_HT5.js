function HT5(A, B, Q) {
  if (Q.type !== "assistant") {
    return;
  }
  if (!Array.isArray(Q.message.content)) {
    return;
  }
  for (let Z of Q.message.content) {
    if (Z.type !== "tool_use") {
      continue;
    }
    let G = A.find(Y => Y.name === Z.name);
    if (G) {
      B.set(Z.id, G);
    }
  }
}