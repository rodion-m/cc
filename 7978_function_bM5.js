function bM5(A, B) {
  let Q = 0;
  let Z = B === null || B === undefined;
  for (let G of A) {
    if (!Z) {
      if (G.uuid === B) {
        Z = true;
      }
      continue;
    }
    if (G.type === "assistant") {
      let I = G.message.content;
      if (Array.isArray(I)) {
        Q += I.filter(W => W.type === "tool_use").length;
      }
    }
  }
  return Q;
}