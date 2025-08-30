class ePA extends tPA.Client {
    config;
    constructor(...[A]) {
      let B = I_9.getRuntimeConfig(A || {});
      super(B);
      this.initConfig = B;
      let Q = Y_9.resolveClientEndpointParameters(B);
      let Z = sPA.resolveUserAgentConfig(Q);
      let G = rPA.resolveRetryConfig(Z);
      let Y = Q_9.resolveRegionConfig(G);
      let I = aPA.resolveHostHeaderConfig(Y);
      let W = G_9.resolveEndpointConfig(I);
      let J = oPA.resolveHttpAuthSchemeConfig(W);
      let X = W_9.resolveRuntimeExtensions(J, A?.extensions || []);
      this.config = X;
      this.middlewareStack.use(sPA.getUserAgentPlugin(this.config));
      this.middlewareStack.use(rPA.getRetryPlugin(this.config));
      this.middlewareStack.use(Z_9.getContentLengthPlugin(this.config));
      this.middlewareStack.use(aPA.getHostHeaderPlugin(this.config));
      this.middlewareStack.use(A_9.getLoggerPlugin(this.config));
      this.middlewareStack.use(B_9.getRecursionDetectionPlugin(this.config));
      this.middlewareStack.use(p10.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
        httpAuthSchemeParametersProvider: oPA.defaultSTSHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async F => new p10.DefaultIdentityProviderConfig({
          "aws.auth#sigv4": F.credentials
        })
      }));
      this.middlewareStack.use(p10.getHttpSigningPlugin(this.config));
    }
    destroy() {
      super.destroy();
    }
  }