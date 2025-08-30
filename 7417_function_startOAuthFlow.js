async startOAuthFlow(A, B) {
    this.authCodeListener = new qM0();
    this.port = await this.authCodeListener.start();
    let Q = eyB(this.codeVerifier);
    let Z = AkB();
    let G = {
      codeChallenge: Q,
      state: Z,
      port: this.port,
      loginWithClaudeAi: B?.loginWithClaudeAi,
      inferenceOnly: B?.inferenceOnly,
      orgUUID: B?.orgUUID
    };
    let Y = xo1({
      ...G,
      isManual: true
    });
    let I = xo1({
      ...G,
      isManual: false
    });
    let W = await this.waitForAuthorizationCode(Z, async () => {
      await A(Y);
      await pU(I);
    });
    let J = this.authCodeListener?.hasPendingResponse() ?? false;
    try {
      let X = await mVA(W, Z, this.codeVerifier, this.port, !J, B?.expiresIn);
      OM0({
        clearOnboarding: false
      });
      if (X.account) {
        this.storeAccountInfo(X);
      }
      if (J) {
        let V = GD1(X.scope);
        this.authCodeListener?.handleSuccessRedirect(V);
      }
      let F = await vo1(X.access_token);
      return this.formatTokens(X, F);
    } catch (X) {
      if (J) {
        this.authCodeListener?.handleErrorRedirect();
      }
      throw X;
    } finally {
      this.authCodeListener?.close();
    }
  }