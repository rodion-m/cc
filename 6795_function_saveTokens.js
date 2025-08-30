async saveTokens(A) {
    let B = Kz();
    let Q = B.read() || {};
    let Z = Ym(this.serverName, this.serverConfig);
    $2(this.serverName, "Saving tokens");
    $2(this.serverName, `Token expires in: ${A.expires_in}`);
    $2(this.serverName, `Has refresh token: ${!!A.refresh_token}`);
    let G = {
      ...Q,
      mcpOAuth: {
        ...Q.mcpOAuth,
        [Z]: {
          ...Q.mcpOAuth?.[Z],
          serverName: this.serverName,
          serverUrl: this.serverConfig.url,
          accessToken: A.access_token,
          refreshToken: A.refresh_token,
          expiresAt: Date.now() + (A.expires_in || 3600) * 1000,
          scope: A.scope
        }
      }
    };
    B.update(G);
  }