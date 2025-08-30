async function ZF5(A) {
  let B = XF5(A);
  if (B.length === 0) {
    return [];
  }
  try {
    let Q = await IS();
    return B.map(G => {
      let Y = G.replace("agent-", "");
      let I = Q.find(W => W.agentType === Y);
      if (!I) {
        J1("tengu_at_mention_agent_not_found", {});
        return null;
      }
      J1("tengu_at_mention_agent_success", {});
      return {
        type: "agent_mention",
        agentType: I.agentType
      };
    }).filter(G => G !== null);
  } catch (Q) {
    w1(Q);
    return [];
  }
}