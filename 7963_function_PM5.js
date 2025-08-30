async function* PM5(A, B, Q, Z) {
  let G = Z;
  for (let Y of A) {
    for await (let I of wmB(Y, B.find(W => W.message.content.some(J => J.type === "tool_use" && J.id === Y.id)), Q, G)) {
      if (I.contextModifier) {
        G = I.contextModifier.modifyContext(G);
      }
      yield {
        message: I.message,
        newContext: G
      };
    }
  }
}