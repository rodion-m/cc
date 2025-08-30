async function* SM5(A, B, Q, Z) {
  let G = K1B(A.map(Y => wmB(Y, B.find(I => I.message.content.some(W => W.type === "tool_use" && W.id === Y.id)), Q, Z)), LM5);
  yield* J9B(G);
}