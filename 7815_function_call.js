async call(A, B) {
    let Q = B.getToolPermissionContext();
    let Z = Gq(Q, false).map(G => G.name);
    return GT0.createElement(bgB, {
      toolNames: Z,
      onExit: A
    });
  }