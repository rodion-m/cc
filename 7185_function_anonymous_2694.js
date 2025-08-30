async () => {
  try {
    let A = await nL("agents");
    let B = [];
    let Q = A.map(({
      filePath: K,
      baseDir: H,
      frontmatter: z,
      content: D,
      source: C
    }) => {
      let w = pX5(K, H, z, D, C);
      if (!w) {
        let L = lX5(z);
        B.push({
          path: K,
          error: L
        });
        x1(`Failed to parse agent from ${K}: ${L}`);
        J1("tengu_agent_parse_error", {
          error: L,
          location: C
        });
        return null;
      }
      return w;
    }).filter(K => K !== null);
    let Z = process.env.ENABLE_PLUGINS ? await c11() : [];
    let G = new Map();
    let Y = [];
    let I = gN0();
    let W = Q.filter(K => K.source === "policySettings");
    let J = Q.filter(K => K.source === "userSettings");
    let X = Q.filter(K => K.source === "projectSettings");
    let F = [I, Z, J, X, W];
    for (let K of F) {
      for (let H of K) {
        G.set(H.agentType, H);
        Y.push(H);
      }
    }
    let V = Array.from(G.values());
    for (let K of V) {
      if (K.color) {
        d11(K.agentType, K.color);
      }
    }
    return {
      activeAgents: V,
      allAgents: Y,
      failedFiles: B.length > 0 ? B : undefined
    };
  } catch (A) {
    let B = A instanceof Error ? A.message : String(A);
    x1(`Error loading agent definitions: ${B}`);
    w1(A instanceof Error ? A : new Error(String(A)));
    let Q = gN0();
    return {
      activeAgents: Q,
      allAgents: Q,
      failedFiles: [{
        path: "unknown",
        error: B
      }]
    };
  }
}