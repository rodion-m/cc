formatTokens(A, B) {
    return {
      accessToken: A.access_token,
      refreshToken: A.refresh_token,
      expiresAt: Date.now() + A.expires_in * 1000,
      scopes: GD1(A.scope),
      subscriptionType: B
    };
  }