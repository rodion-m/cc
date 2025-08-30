function Y_1() {
  let A = Ko();
  let B = i2();
  let Q = V0();
  let Z = Q.oauthAccount?.organizationUuid;
  let G = Q.oauthAccount?.emailAddress;
  let Y = Q.oauthAccount?.accountUuid;
  let I = {
    "user.id": A
  };
  if (zC0("OTEL_METRICS_INCLUDE_SESSION_ID")) {
    I["session.id"] = B;
  }
  if (zC0("OTEL_METRICS_INCLUDE_VERSION")) {
    I["app.version"] = {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://docs.anthropic.com/s/claude-code",
      VERSION: "1.0.98"
    }.VERSION;
  }
  if (Z) {
    I["organization.id"] = Z;
  }
  if (G) {
    I["user.email"] = G;
  }
  if (Y && zC0("OTEL_METRICS_INCLUDE_ACCOUNT_UUID")) {
    I["user.account_uuid"] = Y;
  }
  if (dA.terminal) {
    I["terminal.type"] = dA.terminal;
  }
  return I;
}