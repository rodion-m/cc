function MI9() {
  let A = Rt0();
  if (A !== undefined) {
    return A;
  }
  let B = process.env.CLAUDE_CODE_WEBSOCKET_AUTH_FILE_DESCRIPTOR;
  if (!B) {
    Jp(null);
    return null;
  }
  let Q = parseInt(B, 10);
  if (Number.isNaN(Q)) {
    zA(`CLAUDE_CODE_WEBSOCKET_AUTH_FILE_DESCRIPTOR must be a valid file descriptor number, got: ${B}`);
    Jp(null);
    return null;
  }
  try {
    let Z = M1();
    let G = process.platform === "darwin" || process.platform === "freebsd" ? `/dev/fd/${Q}` : `/proc/self/fd/${Q}`;
    let Y = Z.readFileSync(G, {
      encoding: "utf8"
    }).trim();
    if (!Y) {
      zA("File descriptor contained empty token");
      Jp(null);
      return null;
    }
    x1(`Successfully read token from file descriptor ${Q}`);
    Jp(Y);
    return Y;
  } catch (Z) {
    zA(`Failed to read token from file descriptor ${Q}: ${Z instanceof Error ? Z.message : String(Z)}`);
    Jp(null);
    return null;
  }
}