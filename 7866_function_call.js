async call(A, B) {
    let Q = B.getToolPermissionContext();
    let Z = Gq(Q, true);
    let G = await FE();
    return zT0.createElement(nuB, {
      tools: Z,
      onExit: A,
      initialAgents: G.activeAgents,
      initialAllAgents: G.allAgents
    });
  }