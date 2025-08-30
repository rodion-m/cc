async function dR5(A, B = false) {
  if (!A && !B) {
    return [];
  }
  try {
    let Z = (await IS()).map(Y => ({
      type: "agent",
      displayText: `agent-${Y.agentType}`,
      description: `Agent: ${mR5(Y.whenToUse)}`,
      agentType: Y.agentType,
      color: m11(Y.agentType)
    }));
    if (!A) {
      return Z;
    }
    let G = A.toLowerCase();
    return Z.filter(Y => Y.agentType.toLowerCase().includes(G) || Y.displayText.toLowerCase().includes(G));
  } catch (Q) {
    w1(Q);
    return [];
  }
}