async function Gb(A, B, Q, Z, G) {
  let Y = process.version.match(/^v(\d+)\./)?.[1];
  if (!Y || parseInt(Y) < 18) {
    console.error(o1.bold.red("Error: Claude Code requires Node.js version 18 or higher."));
    process.exit(1);
  }
  if (G) {
    RK1(G);
  }
  gC0();
  if (I9(false)) {
    console.warn("Running in CI environment - interactive features are limited");
  }
  let I = wj2();
  if (I.status === "restored") {
    console.log(o1.yellow("Detected an interrupted iTerm2 setup. Your original settings have been restored. You may need to restart iTerm2 for the changes to take effect."));
  } else if (I.status === "failed") {
    console.error(o1.red(`Failed to restore iTerm2 settings. Please manually restore your original settings with: defaults import com.googlecode.iterm2 ${I.backupPath}.`));
  }
  try {
    let F = await QT1();
    if (F.status === "restored") {
      console.log(o1.yellow("Detected an interrupted Terminal.app setup. Your original settings have been restored. You may need to restart Terminal.app for the changes to take effect."));
    } else if (F.status === "failed") {
      console.error(o1.red(`Failed to restore Terminal.app settings. Please manually restore your original settings with: defaults import com.apple.Terminal ${F.backupPath}.`));
    }
  } catch (F) {
    w1(F instanceof Error ? F : new Error(String(F)));
  }
  let W = Q ?? false;
  vU(A);
  MmB();
  tX();
  clB();
  ilB();
  HO0();
  fN2();
  GA1();
  th1();
  Cg1(W);
  PV();
  iw();
  Qu();
  eg();
  p31().catch(w1);
  Jb1([], i2());
  e1B();
  KA2();
  nQB().catch(w1);
  mj2();
  let J = E4();
  setTimeout(() => J.abort(), 3000);
  aH1(BA(), J.signal, []);
  if (B === "bypassPermissions") {
    if (process.platform !== "win32" && typeof process.getuid === "function" && process.getuid() === 0 && !process.env.IS_SANDBOX) {
      console.error("--dangerously-skip-permissions cannot be used with root/sudo privileges for security reasons");
      process.exit(1);
    }
  }
  let X = D9();
  if (X.lastCost !== undefined && X.lastDuration !== undefined) {
    J1("tengu_exit", {
      last_session_cost: X.lastCost,
      last_session_api_duration: X.lastAPIDuration,
      last_session_tool_duration: X.lastToolDuration,
      last_session_duration: X.lastDuration,
      last_session_lines_added: X.lastLinesAdded,
      last_session_lines_removed: X.lastLinesRemoved,
      last_session_total_input_tokens: X.lastTotalInputTokens,
      last_session_total_output_tokens: X.lastTotalOutputTokens,
      last_session_total_cache_creation_input_tokens: X.lastTotalCacheCreationInputTokens,
      last_session_total_cache_read_input_tokens: X.lastTotalCacheReadInputTokens,
      last_session_id: X.lastSessionId
    });
    u8({
      ...X,
      lastCost: undefined,
      lastAPIDuration: undefined,
      lastToolDuration: undefined,
      lastDuration: undefined,
      lastLinesAdded: undefined,
      lastLinesRemoved: undefined,
      lastTotalInputTokens: undefined,
      lastTotalOutputTokens: undefined,
      lastTotalCacheCreationInputTokens: undefined,
      lastTotalCacheReadInputTokens: undefined,
      lastSessionId: undefined
    });
  }
}