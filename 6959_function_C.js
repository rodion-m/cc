j => {
    let l = Ir2();
    let u = j.maxTokensOverride ? Math.min(Q, j.maxTokensOverride - 1) : Q;
    let o = OC0(dZ() === "bedrock" ? r40(j.model) : []);
    let m = Q > 0 ? {
      budget_tokens: u,
      type: "enabled"
    } : undefined;
    let S = j?.maxTokensOverride || Y.maxOutputTokensOverride || Math.max(Q + 1, RC0(Y.model));
    return {
      model: o61(Y.model),
      messages: _b6(V),
      temperature: F,
      system: J,
      tools: [...I, ...(Y.extraToolSchemas ?? [])],
      tool_choice: Y.toolChoice,
      ...(X ? {
        betas: W
      } : {}),
      metadata: aZ1(),
      max_tokens: S,
      thinking: m,
      ...(l && X && W.includes(xA2) ? {
        context_management: l
      } : {}),
      ...o
    };
  }