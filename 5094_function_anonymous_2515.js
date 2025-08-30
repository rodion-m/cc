() => {
  if (process.env.CLAUDE_CODE_USE_BEDROCK || process.env.CLAUDE_CODE_USE_VERTEX || process.env.DISABLE_TELEMETRY || process.env.CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC) {
    return null;
  }
  let A = Ho(true);
  let B = {
    networkConfig: {
      api: "https://statsig.anthropic.com/v1/"
    },
    environment: {
      tier: ["test", "dev"].includes("production") ? "development" : "production"
    },
    includeCurrentPageUrlWithEvents: false,
    logLevel: sM1.LogLevel.None,
    storageProvider: new TY0(),
    customUserCacheKeyFunc: (Z, G) => {
      return Ha4("sha1").update(Z).update(G.userID || "").digest("hex").slice(0, 10);
    }
  };
  Bu = new sM1.StatsigClient(bN2, A, B);
  Bu.on("error", () => {
    GB.head("https://api.anthropic.com/api/hello").catch(() => {});
  });
  let Q = Bu.initializeAsync().then(() => {});
  process.on("beforeExit", async () => {
    await Bu?.flush();
  });
  process.on("exit", () => {
    Bu?.flush();
  });
  return {
    client: Bu,
    initialized: Q
  };
}