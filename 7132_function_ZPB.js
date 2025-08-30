function ZPB() {
  HX5();
  Gb1.diag.setLogger(new yN0(), Gb1.DiagLogLevel.ERROR);
  let A = [];
  if (sTB()) {
    A.push(...zX5());
  }
  if (UX5()) {
    A.push(CX5());
  }
  let B = JQ();
  let Q = {
    [zv.ATTR_SERVICE_NAME]: "claude-code",
    [zv.ATTR_SERVICE_VERSION]: {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://docs.anthropic.com/s/claude-code",
      VERSION: "1.0.98"
    }.VERSION
  };
  if (B === "wsl") {
    let K = RQ1();
    if (K) {
      Q["wsl.version"] = K;
    }
  }
  let Z = pw.resourceFromAttributes(Q);
  let G = pw.resourceFromAttributes(pw.osDetector.detect().attributes || {});
  let Y = pw.hostDetector.detect();
  let I = Y.attributes?.[zv.SEMRESATTRS_HOST_ARCH] ? {
    [zv.SEMRESATTRS_HOST_ARCH]: Y.attributes[zv.SEMRESATTRS_HOST_ARCH]
  } : {};
  let W = pw.resourceFromAttributes(I);
  let J = pw.resourceFromAttributes(pw.envDetector.detect().attributes || {});
  let X = Z.merge(G).merge(W).merge(J);
  let F = new Yb1.MeterProvider({
    resource: X,
    views: [],
    readers: A
  });
  if (sTB()) {
    let K = DX5();
    if (K.length > 0) {
      let H = new g11.LoggerProvider({
        resource: X
      });
      for (let D of K) {
        H.addLogRecordProcessor(new g11.BatchLogRecordProcessor(D, {
          scheduledDelayMillis: parseInt(process.env.OTEL_LOGS_EXPORT_INTERVAL || KX5.toString())
        }));
      }
      xN0.logs.setGlobalLoggerProvider(H);
      Dt0(H);
      let z = xN0.logs.getLogger("com.anthropic.claude_code.events", {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://docs.anthropic.com/s/claude-code",
        VERSION: "1.0.98"
      }.VERSION);
      Ut0(z);
    }
  }
  FM(async () => {
    let K = parseInt(process.env.CLAUDE_CODE_OTEL_SHUTDOWN_TIMEOUT_MS || "1000");
    try {
      let H = [F.shutdown()];
      let z = zt0();
      if (z) {
        H.push(z.shutdown());
      }
      await Promise.race([Promise.all(H), new Promise((D, C) => setTimeout(() => C(new Error("OpenTelemetry shutdown timeout")), K))]);
    } catch (H) {
      if (H instanceof Error && H.message.includes("timeout")) {
        zA(`
OpenTelemetry telemetry flush timed out after ${K}ms

To resolve this issue, you can:
1. Increase the timeout by setting CLAUDE_CODE_OTEL_SHUTDOWN_TIMEOUT_MS env var (e.g., 5000 for 5 seconds)
2. Check if your OpenTelemetry backend is experiencing scalability issues
3. Disable OpenTelemetry by unsetting CLAUDE_CODE_ENABLE_TELEMETRY env var

Current timeout: ${K}ms
`);
      }
      throw H;
    }
  });
  return F.getMeter("com.anthropic.claude_code", {
    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
    PACKAGE_URL: "@anthropic-ai/claude-code",
    README_URL: "https://docs.anthropic.com/s/claude-code",
    VERSION: "1.0.98"
  }.VERSION);
}