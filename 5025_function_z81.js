function z81(A) {
  if (!xR(A.scopes)) {
    return {
      success: true
    };
  }
  if (!A.refreshToken || !A.expiresAt) {
    return {
      success: true
    };
  }
  try {
    let B = Kz();
    let Q = B.read() || {};
    Q.claudeAiOauth = {
      accessToken: A.accessToken,
      refreshToken: A.refreshToken,
      expiresAt: A.expiresAt,
      scopes: A.scopes,
      subscriptionType: A.subscriptionType
    };
    let Z = B.update(Q);
    ZZ.cache?.clear?.();
    Nq1();
    return Z;
  } catch (B) {
    w1(B);
    return {
      success: false,
      warning: "Failed to save OAuth tokens"
    };
  }
}