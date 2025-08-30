() => {
  let A = {};
  if (process.env.CLAUDE_CODE_CLIENT_CERT) {
    try {
      A.cert = M1().readFileSync(process.env.CLAUDE_CODE_CLIENT_CERT, {
        encoding: "utf8"
      });
      x1("mTLS: Loaded client certificate from CLAUDE_CODE_CLIENT_CERT");
    } catch (B) {
      zA(`mTLS: Failed to load client certificate: ${B}`);
    }
  }
  if (process.env.CLAUDE_CODE_CLIENT_KEY) {
    try {
      A.key = M1().readFileSync(process.env.CLAUDE_CODE_CLIENT_KEY, {
        encoding: "utf8"
      });
      x1("mTLS: Loaded client key from CLAUDE_CODE_CLIENT_KEY");
    } catch (B) {
      zA(`mTLS: Failed to load client key: ${B}`);
    }
  }
  if (process.env.CLAUDE_CODE_CLIENT_KEY_PASSPHRASE) {
    A.passphrase = process.env.CLAUDE_CODE_CLIENT_KEY_PASSPHRASE;
    x1("mTLS: Using client key passphrase");
  }
  if (Object.keys(A).length === 0) {
    return;
  }
  return A;
}