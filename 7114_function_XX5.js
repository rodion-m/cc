async function XX5() {
  let A = AV(GC());
  if (A.error) {
    x1(`Metrics opt-out check failed: ${A.error}`);
    throw new Error(`Auth error: ${A.error}`);
  }
  let B = {
    "Content-Type": "application/json",
    "User-Agent": lC(),
    ...A.headers
  };
  try {
    let Z = await GB.get("https://api.anthropic.com/api/claude_code/organizations/metrics_enabled", {
      headers: B,
      timeout: 5000
    });
    x1(`Metrics opt-out API response: enabled=${Z.data.metrics_logging_enabled}`);
    return {
      enabled: Z.data.metrics_logging_enabled,
      hasError: false
    };
  } catch (Q) {
    x1(`Failed to check metrics opt-out status: ${Q instanceof Error ? Q.message : String(Q)}`);
    w1(Q);
    return {
      enabled: false,
      hasError: true
    };
  }
}