function Z9B(A, B) {
  let Q = BG1(A);
  if (!Q) {
    return new Set();
  }
  let Z = B.find(I => I.type === "assistant" && I.message.content.some(W => W.type === "tool_use" && W.id === Q));
  if (!Z) {
    return new Set();
  }
  let G = Z.message.id;
  let Y = B.filter(I => I.type === "assistant" && I.message.id === G);
  return new Set(Y.flatMap(I => I.message.content.filter(W => W.type === "tool_use").map(W => W.id)));
}