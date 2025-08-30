function eR5(A, B) {
  let Q = Ts({
    permissionMode: A,
    mainLoopModel: GY(),
    exceeds200kTokens: B
  });
  let G = g2()?.outputStyle || bW;
  return {
    ...MM(),
    model: {
      id: Q,
      display_name: zT(Q)
    },
    workspace: {
      current_dir: BA(),
      project_dir: KQ()
    },
    version: {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://docs.anthropic.com/s/claude-code",
      VERSION: "1.0.98"
    }.VERSION,
    output_style: {
      name: G
    },
    cost: {
      total_cost_usd: ZC(),
      total_duration_ms: jB1(),
      total_api_duration_ms: QN(),
      total_lines_added: Gp(),
      total_lines_removed: Yp()
    },
    exceeds_200k_tokens: B
  };
}