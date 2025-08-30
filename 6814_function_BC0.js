async function BC0(A, B) {
  try {
    await cZ1(A, B);
    let Q = await ke(A, B);
    if (Q.type !== "connected") {
      return {
        client: Q,
        tools: [],
        commands: []
      };
    }
    let Z = !!Q.capabilities?.resources;
    let [G, Y, I] = await Promise.all([AC0(Q), JQB(Q), Z ? WQB(Q) : Promise.resolve([])]);
    let W = [];
    if (Z) {
      if (![Se, je].some(X => G.some(F => F.name === X.name))) {
        W.push(Se, je);
      }
    }
    return {
      client: Q,
      tools: [...G, ...W],
      commands: Y,
      resources: I.length > 0 ? I : undefined
    };
  } catch (Q) {
    RG(A, `Error during reconnection: ${Q instanceof Error ? Q.message : String(Q)}`);
    return {
      client: {
        name: A,
        type: "failed",
        config: B
      },
      tools: [],
      commands: []
    };
  }
}