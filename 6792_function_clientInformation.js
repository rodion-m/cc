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