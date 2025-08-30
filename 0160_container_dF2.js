class dF2 extends mF2.Client {
    config;
    constructor(...[A]) {
      let B = ay4.getRuntimeConfig(A || {});
      super(B);
      this.initConfig = B;
      let Q = ny4.resolveClientEndpointParameters(B);
      let Z = hF2.resolveUserAgentConfig(Q);
      let G = gF2.resolveRetryConfig(Z);
      let Y = ly4.resolveRegionConfig(G);
      let I = fF2.resolveHostHeaderConfig(Y);
      let W = iy4.resolveEndpointConfig(I);
      let J = uF2.resolveHttpAuthSchemeConfig(W);
      let X = sy4.resolveRuntimeExtensions(J, A?.extensions || []);
      this.config = X;
      this.middlewareStack.use(hF2.getUserAgentPlugin(this.config));
      this.middlewareStack.use(gF2.getRetryPlugin(this.config));
      this.middlewareStack.use(py4.getContentLengthPlugin(this.config));
      this.middlewareStack.use(fF2.getHostHeaderPlugin(this.config));
      this.middlewareStack.use(dy4.getLoggerPlugin(this.config));
      this.middlewareStack.use(cy4.getRecursionDetectionPlugin(this.config));
      this.middlewareStack.use(D30.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
        httpAuthSchemeParametersProvider: uF2.defaultSTSHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async F => new D30.DefaultIdentityProviderConfig({
          "aws.auth#sigv4": F.credentials
        })
      }));
      this.middlewareStack.use(D30.getHttpSigningPlugin(this.config));
    }
    destroy() {
      super.destroy();
    }
  }