function jN5(A, B) {
  let Q = null;
  for (let Z of B) {
    if (Z.type !== "assistant" || !Array.isArray(Z.message.content)) {
      continue;
    }
    for (let G of Z.message.content) {
      if (G.type === "tool_use" && G.id === A) {
        Q = G;
      }
    }
  }
  return Q;
}