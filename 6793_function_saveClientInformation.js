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