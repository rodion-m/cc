function dX5(A, B, Q, Z) {
  let G = M1();
  try {
    let Y = G.readFileSync(A, {
      encoding: "utf-8"
    });
    let {
      frontmatter: I,
      content: W
    } = q_(Y);
    let J = I.name || uX5(A).replace(/\.md$/, "");
    let F = [B, ...Q, J].join(":");
    let V = I.description || I["when-to-use"] || `Agent from ${B} plugin`;
    let K = VT1(I.tools);
    let H = I.color;
    let z = I.model;
    return {
      agentType: F,
      whenToUse: V,
      tools: K,
      systemPrompt: W.trim(),
      source: "plugin",
      color: H,
      model: z,
      filename: J,
      plugin: Z
    };
  } catch (Y) {
    zA(`Failed to load agent from ${A}: ${Y}`);
    return null;
  }
}