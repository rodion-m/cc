async function EmB(A, B, Q, Z, G, Y) {
  let I = {
    messages: A,
    systemPrompt: B,
    userContext: Q,
    systemContext: Z,
    toolUseContext: G,
    querySource: Y
  };
  for (let W of qM5) {
    try {
      await W(I);
    } catch (J) {
      w1(J instanceof Error ? J : new Error(`Post-sampling hook failed: ${J}`));
    }
  }
}