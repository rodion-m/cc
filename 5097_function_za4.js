async function za4(A, B) {
  if (process.env.CLAUDE_CODE_USE_BEDROCK || process.env.CLAUDE_CODE_USE_VERTEX || process.env.DISABLE_TELEMETRY || process.env.CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC) {
    return;
  }
  try {
    let Q = B.model ? String(B.model) : GY();
    let Z = t$(Q);
    let [G, Y, I] = await Promise.all([Qu(), dA.getPackageManagers(), dA.getRuntimes()]);
    if (!G) {
      return;
    }
    let W = {
      ...B,
      model: Q,
      sessionId: i2(),
      userType: "external",
      ...(Z.length > 0 ? {
        betas: Z.join(",")
      } : {}),
      env: JSON.stringify({
        platform: dA.platform,
        nodeVersion: dA.nodeVersion,
        terminal: dA.terminal,
        packageManagers: Y.join(","),
        runtimes: I.join(","),
        isRunningWithBun: dA.isRunningWithBun(),
        isCi: I9(false),
        isClaubbit: process.env.CLAUBBIT === "true",
        isGithubAction: process.env.GITHUB_ACTIONS === "true",
        isClaudeCodeAction: process.env.CLAUDE_CODE_ACTION === "1" || process.env.CLAUDE_CODE_ACTION === "true",
        isClaudeAiAuth: o2(),
        version: {
          ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
          PACKAGE_URL: "@anthropic-ai/claude-code",
          README_URL: "https://docs.anthropic.com/s/claude-code",
          VERSION: "1.0.98"
        }.VERSION,
        ...(process.env.GITHUB_ACTIONS === "true" && {
          githubEventName: process.env.GITHUB_EVENT_NAME,
          githubActionsRunnerEnvironment: process.env.RUNNER_ENVIRONMENT,
          githubActionsRunnerOs: process.env.RUNNER_OS,
          githubActionRef: process.env.GITHUB_ACTION_PATH?.includes("claude-code-action/") ? process.env.GITHUB_ACTION_PATH.split("claude-code-action/")[1] : undefined
        }),
        ...(RQ1() && {
          wslVersion: RQ1()
        })
      }),
      entrypoint: process.env.CLAUDE_CODE_ENTRYPOINT,
      isInteractive: String($t0()),
      clientType: qt0(),
      ...undefined,
      sweBenchRunId: process.env.SWE_BENCH_RUN_ID || "",
      sweBenchInstanceId: process.env.SWE_BENCH_INSTANCE_ID || "",
      sweBenchTaskId: process.env.SWE_BENCH_TASK_ID || ""
    };
    let J = {
      eventName: A,
      metadata: W
    };
    G.logEvent(J);
    await G.flush();
  } catch (Q) {}
}