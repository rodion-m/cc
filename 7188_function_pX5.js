function pX5(A, B, Q, Z, G) {
  try {
    let {
      name: Y,
      description: I
    } = Q;
    if (!Y || typeof Y !== "string" || !I || typeof I !== "string") {
      let H = `Agent file ${A} is missing required '${!Y || typeof Y !== "string" ? "name" : "description"}' in frontmatter`;
      x1(H);
      w1(new Error(H));
      return null;
    }
    I = I.replace(/\\n/g, `
`);
    let {
      color: W,
      model: J
    } = Q;
    let X = J && typeof J === "string" && a61.includes(J);
    if (J && typeof J === "string" && !X) {
      let K = `Agent file ${A} has invalid model '${J}'. Valid options: ${a61.join(", ")}`;
      x1(K);
      w1(new Error(K));
    }
    let F = cX5(A, ".md");
    return {
      baseDir: B,
      agentType: Y,
      whenToUse: I,
      tools: VT1(Q.tools),
      systemPrompt: Z.trim(),
      source: G,
      filename: F,
      ...(W && typeof W === "string" && Cv.includes(W) ? {
        color: W
      } : {}),
      ...(X ? {
        model: J
      } : {})
    };
  } catch (Y) {
    let I = Y instanceof Error ? Y.message : String(Y);
    x1(`Error parsing agent from ${A}: ${I}`);
    w1(Y instanceof Error ? Y : new Error(String(Y)));
    return null;
  }
}