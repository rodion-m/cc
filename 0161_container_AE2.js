class AE2 extends eU2.Client {
    config;
    constructor(...[A]) {
      let B = Vd4.getRuntimeConfig(A || {});
      super(B);
      this.initConfig = B;
      let Q = Fd4.resolveClientEndpointParameters(B);
      let Z = rU2.resolveUserAgentConfig(Q);
      let G = oU2.resolveRetryConfig(Z);
      let Y = Wd4.resolveRegionConfig(G);
      let I = sU2.resolveHostHeaderConfig(Y);
      let W = Xd4.resolveEndpointConfig(I);
      let J = tU2.resolveHttpAuthSchemeConfig(W);
      let X = Kd4.resolveRuntimeExtensions(J, A?.extensions || []);
      this.config = X;
      this.middlewareStack.use(rU2.getUserAgentPlugin(this.config));
      this.middlewareStack.use(oU2.getRetryPlugin(this.config));
      this.middlewareStack.use(Jd4.getContentLengthPlugin(this.config));
      this.middlewareStack.use(sU2.getHostHeaderPlugin(this.config));
      this.middlewareStack.use(Yd4.getLoggerPlugin(this.config));
      this.middlewareStack.use(Id4.getRecursionDetectionPlugin(this.config));
      this.middlewareStack.use(VG0.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
        httpAuthSchemeParametersProvider: tU2.defaultSTSHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async F => new VG0.DefaultIdentityProviderConfig({
          "aws.auth#sigv4": F.credentials
        })
      }));
      this.middlewareStack.use(VG0.getHttpSigningPlugin(this.config));
    }
    destroy() {
      super.destroy();
    }
  }