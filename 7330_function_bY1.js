function bY1(A) {
  if (!A) {
    return 0;
  }
  return A.activeAgents.filter(B => B.source !== "built-in").reduce((B, Q) => {
    let Z = `${Q.agentType}: ${Q.whenToUse}`;
    return B + f3(Z);
  }, 0);
}