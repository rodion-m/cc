() => {
  if (process.env.CLAUDE_CODE_OAUTH_TOKEN) {
    return {
      accessToken: process.env.CLAUDE_CODE_OAUTH_TOKEN,
      refreshToken: null,
      expiresAt: null,
      scopes: ["user:inference"],
      subscriptionType: null
    };
  }
  try {
    let Q = Kz().read()?.claudeAiOauth;
    if (!Q?.accessToken) {
      return null;
    }
    if (!Q.subscriptionType) {
      let Z = Q.isMax === false ? "pro" : "max";
      return {
        ...Q,
        subscriptionType: Z
      };
    }
    return Q;
  } catch (A) {
    w1(A);
    return null;
  }
}