function xo1({
  codeChallenge: A,
  state: B,
  port: Q,
  isManual: Z,
  loginWithClaudeAi: G,
  inferenceOnly: Y,
  orgUUID: I
}) {
  let W = G ? t6().CLAUDE_AI_AUTHORIZE_URL : t6().CONSOLE_AUTHORIZE_URL;
  let J = new URL(W);
  J.searchParams.append("code", "true");
  J.searchParams.append("client_id", t6().CLIENT_ID);
  J.searchParams.append("response_type", "code");
  J.searchParams.append("redirect_uri", Z ? t6().MANUAL_REDIRECT_URL : `http://localhost:${Q}/callback`);
  let X = Y ? [_o1] : t6().SCOPES;
  J.searchParams.append("scope", X.join(" "));
  J.searchParams.append("code_challenge", A);
  J.searchParams.append("code_challenge_method", "S256");
  J.searchParams.append("state", B);
  if (I) {
    J.searchParams.append("orgUUID", I);
  }
  return J.toString();
}