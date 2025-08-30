async function FV5(A) {
  let B = await Ev(A);
  let Q = {
    totalTokens: 0,
    toolCallTokens: 0,
    toolResultTokens: 0,
    attachmentTokens: 0,
    assistantMessageTokens: 0,
    userMessageTokens: 0,
    toolCallsByType: new Map(),
    toolResultsByType: new Map(),
    attachmentsByType: new Map()
  };
  let Z = await vP(lI(B.messages).map(G => {
    if (G.type === "assistant") {
      return {
        role: "assistant",
        content: G.message.content
      };
    }
    return G.message;
  }), [], false);
  Q.totalTokens = Z ?? 0;
  return Q;
}