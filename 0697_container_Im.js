class Im {
  serverName;
  serverConfig;
  redirectUri;
  handleRedirection;
  _codeVerifier;
  _authorizationUrl;
  _state;
  constructor(A, B, Q = vv6, Z = false) {
    this.serverName = A;
    this.serverConfig = B;
    this.redirectUri = Q;
    this.handleRedirection = Z;
  }
  get redirectUrl() {
    return this.redirectUri;
  }
  get authorizationUrl() {
    return this._authorizationUrl;
  }
  get clientMetadata() {
    return {
      client_name: `Claude Code (${this.serverName})`,
      redirect_uris: [this.redirectUri],
      grant_types: ["authorization_code", "refresh_token"],
      response_types: ["code"],
      token_endpoint_auth_method: "none"
    };
  }
  async state() {
    if (!this._state) {
      this._state = _v6(32).toString("base64url");
      $2(this.serverName, "Generated new OAuth state");
    }
    return this._state;
  }
  async clientInformation() {
    let B = Kz().read();
    let Q = Ym(this.serverName, this.serverConfig);
    let Z = B?.mcpOAuth?.[Q];
    if (Z?.clientId) {
      $2(this.serverName, "Found client info");
      return {
        client_id: Z.clientId,
        client_secret: Z.clientSecret
      };
    }
    $2(this.serverName, "No client info found");
    return;
  }
  async saveClientInformation(A) {
    let B = Kz();
    let Q = B.read() || {};
    let Z = Ym(this.serverName, this.serverConfig);
    let G = {
      ...Q,
      mcpOAuth: {
        ...Q.mcpOAuth,
        [Z]: {
          ...Q.mcpOAuth?.[Z],
          serverName: this.serverName,
          serverUrl: this.serverConfig.url,
          clientId: A.client_id,
          clientSecret: A.client_secret,
          accessToken: Q.mcpOAuth?.[Z]?.accessToken || "",
          expiresAt: Q.mcpOAuth?.[Z]?.expiresAt || 0
        }
      }
    };
    B.update(G);
  }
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
  async redirectToAuthorization(A) {
    this._authorizationUrl = A.toString();
    if (!this.handleRedirection) {
      $2(this.serverName, "Redirection handling is disabled, skipping redirect");
      return;
    }
    let B = A.toString();
    if (!B.startsWith("http://") && !B.startsWith("https://")) {
      throw new Error("Invalid authorization URL: must use http:// or https:// scheme");
    }
    $2(this.serverName, "Redirecting to authorization URL");
    $2(this.serverName, `Authorization URL: ${B}`);
    $2(this.serverName, `Opening authorization URL: ${B}`);
    if (!(await pU(B))) {
      process.stdout.write(`
Couldn't open browser automatically. Please manually open the URL above in your browser.
`);
    }
  }
  async saveCodeVerifier(A) {
    $2(this.serverName, "Saving code verifier");
    this._codeVerifier = A;
  }
  async codeVerifier() {
    if (!this._codeVerifier) {
      $2(this.serverName, "No code verifier saved");
      throw new Error("No code verifier saved");
    }
    $2(this.serverName, "Returning code verifier");
    return this._codeVerifier;
  }
}