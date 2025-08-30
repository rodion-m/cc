i10 => {
  Object.defineProperty(i10, "__esModule", {
    value: true
  });
  i10.STSClient = i10.__Client = undefined;
  var aPA = H91();
  var A_9 = z91();
  var B_9 = D91();
  var sPA = Dn();
  var Q_9 = $4();
  var p10 = zB();
  var Z_9 = aY();
  var G_9 = y6();
  var rPA = g4();
  var tPA = V6();
  Object.defineProperty(i10, "__Client", {
    enumerable: true,
    get: function () {
      return tPA.Client;
    }
  });
  var oPA = g10();
  var Y_9 = e91();
  var I_9 = fPA();
  var W_9 = nPA();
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
  i10.STSClient = ePA;
}