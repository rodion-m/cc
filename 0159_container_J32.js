class J32 extends W32.Client {
    config;
    constructor(...[A]) {
      let B = Yq4.getRuntimeConfig(A || {});
      super(B);
      this.initConfig = B;
      let Q = Gq4.resolveClientEndpointParameters(B);
      let Z = G32.resolveUserAgentConfig(Q);
      let G = Y32.resolveRetryConfig(Z);
      let Y = Bq4.resolveRegionConfig(G);
      let I = Z32.resolveHostHeaderConfig(Y);
      let W = Zq4.resolveEndpointConfig(I);
      let J = I32.resolveHttpAuthSchemeConfig(W);
      let X = Iq4.resolveRuntimeExtensions(J, A?.extensions || []);
      this.config = X;
      this.middlewareStack.use(G32.getUserAgentPlugin(this.config));
      this.middlewareStack.use(Y32.getRetryPlugin(this.config));
      this.middlewareStack.use(Qq4.getContentLengthPlugin(this.config));
      this.middlewareStack.use(Z32.getHostHeaderPlugin(this.config));
      this.middlewareStack.use(ew4.getLoggerPlugin(this.config));
      this.middlewareStack.use(Aq4.getRecursionDetectionPlugin(this.config));
      this.middlewareStack.use(F80.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
        httpAuthSchemeParametersProvider: I32.defaultSTSHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async F => new F80.DefaultIdentityProviderConfig({
          "aws.auth#sigv4": F.credentials
        })
      }));
      this.middlewareStack.use(F80.getHttpSigningPlugin(this.config));
    }
    destroy() {
      super.destroy();
    }
  }