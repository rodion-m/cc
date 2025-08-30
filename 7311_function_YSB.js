async function YSB(A, B, Q, Z, G) {
  let Y = Ts({
    permissionMode: Q().mode,
    mainLoopModel: B
  });
  let I = Uv(Y);
  let [W, {
    claudeMdTokens: J,
    memoryFileDetails: X
  }, F, {
    mcpToolTokens: V,
    mcpToolDetails: K
  }, {
    agentTokens: H,
    agentDetails: z
  }, D] = await Promise.all([IV5(Z, Y), WV5(), JV5(Z, Q), tN0(Z, Q), XV5(), FV5(A)]);
  let C = D.totalTokens;
  let w = [];
  if (W > 0) {
    w.push({
      name: "System prompt",
      tokens: W,
      color: "secondaryBorder"
    });
  }
  if (F > 0) {
    w.push({
      name: "System tools",
      tokens: F,
      color: "secondaryText"
    });
  }
  if (V > 0) {
    w.push({
      name: "MCP tools",
      tokens: V,
      color: "cyan_FOR_SUBAGENTS_ONLY"
    });
  }
  if (H > 0) {
    w.push({
      name: "Custom agents",
      tokens: H,
      color: "permission"
    });
  }
  if (J > 0) {
    w.push({
      name: "Memory files",
      tokens: J,
      color: "claude"
    });
  }
  if (C !== null && C > 0) {
    w.push({
      name: "Messages",
      tokens: C,
      color: "purple_FOR_SUBAGENTS_ONLY"
    });
  }
  let L = w.reduce((S, a) => S + a.tokens, 0);
  let N = Math.max(0, I - L);
  w.push({
    name: "Free space",
    tokens: N,
    color: "secondaryBorder"
  });
  let T = G && G < 80;
  let M = I >= 1000000 ? T ? 5 : 20 : T ? 5 : 10;
  let P = I >= 1000000 ? 10 : T ? 5 : 10;
  let _ = M * P;
  let b = w.map(S => ({
    ...S,
    squares: S.name === "Free space" ? Math.round(S.tokens / I * _) : Math.max(1, Math.round(S.tokens / I * _)),
    percentageOfTotal: Math.round(S.tokens / I * 100)
  }));
  let j = [];
  for (let S of b) {
    let a = S.tokens / I * _;
    let W1 = Math.floor(a);
    let I1 = a - W1;
    for (let P1 = 0; P1 < S.squares && j.length < _; P1++) {
      let n1 = 1;
      if (P1 === W1 && I1 > 0) {
        n1 = I1;
      }
      j.push({
        color: S.color,
        isFilled: true,
        categoryName: S.name,
        tokens: S.tokens,
        percentage: S.percentageOfTotal,
        squareFullness: n1
      });
    }
  }
  let l = w.find(S => S.name === "Free space");
  while (j.length < _) {
    j.push({
      color: "secondaryBorder",
      isFilled: true,
      categoryName: "Free space",
      tokens: l?.tokens || 0,
      percentage: l ? Math.round(l.tokens / I * 100) : 0,
      squareFullness: 1
    });
  }
  let u = [];
  for (let S = 0; S < P; S++) {
    u.push(j.slice(S * M, (S + 1) * M));
  }
  let o = Math.round(L / I * 100);
  let m;
  return {
    categories: w,
    totalTokens: L,
    maxTokens: I,
    rawMaxTokens: I,
    percentage: o,
    gridRows: u,
    model: Y,
    memoryFiles: X,
    mcpTools: K,
    agents: z,
    messageBreakdown: m
  };
}