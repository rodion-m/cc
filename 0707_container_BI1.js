class BI1 {
  codeVerifier;
  authCodeListener = null;
  port = null;
  manualAuthCodeResolver = null;
  constructor() {
    this.codeVerifier = tyB();
  }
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
  async waitForAuthorizationCode(A, B) {
    return new Promise((Q, Z) => {
      this.manualAuthCodeResolver = Q;
      this.authCodeListener?.waitForAuthorization(A, B).then(G => {
        this.manualAuthCodeResolver = null;
        Q(G);
      }).catch(G => {
        this.manualAuthCodeResolver = null;
        Z(G);
      });
    });
  }
  handleManualAuthCodeInput(A) {
    if (this.manualAuthCodeResolver) {
      this.manualAuthCodeResolver(A.authorizationCode);
      this.manualAuthCodeResolver = null;
      this.authCodeListener?.close();
    }
  }
  storeAccountInfo(A) {
    let B = {
      accountUuid: A.account.uuid,
      emailAddress: A.account.email_address,
      organizationUuid: A.organization?.uuid
    };
    let Q = V0();
    Q.oauthAccount = B;
    PA(Q);
  }
  formatTokens(A, B) {
    return {
      accessToken: A.access_token,
      refreshToken: A.refresh_token,
      expiresAt: Date.now() + A.expires_in * 1000,
      scopes: GD1(A.scope),
      subscriptionType: B
    };
  }
  cleanup() {
    this.authCodeListener?.close();
    this.manualAuthCodeResolver = null;
  }
}