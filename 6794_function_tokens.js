async tokens() {
    let B = Kz().read();
    let Q = Ym(this.serverName, this.serverConfig);
    let Z = B?.mcpOAuth?.[Q];
    if (!Z) {
      $2(this.serverName, "No token data found");
      return;
    }
    let G = (Z.expiresAt - Date.now()) / 1000;
    if (G <= 0 && !Z.refreshToken) {
      $2(this.serverName, "Token expired without refresh token");
      return;
    }
    let Y = {
      access_token: Z.accessToken,
      refresh_token: Z.refreshToken,
      expires_in: G,
      scope: Z.scope,
      token_type: "Bearer"
    };
    $2(this.serverName, "Returning tokens");
    $2(this.serverName, `Token length: ${Y.access_token?.length}`);
    $2(this.serverName, `Has refresh token: ${!!Y.refresh_token}`);
    $2(this.serverName, `Expires in: ${Y.expires_in}`);
    if (G <= 60) {
      $2(this.serverName, "Token is expired or about to expire - SDK should refresh");
    }
    return Y;
  }