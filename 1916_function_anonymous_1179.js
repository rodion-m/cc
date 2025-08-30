U50 => {
  Object.defineProperty(U50, "__esModule", {
    value: true
  });
  U50.STSClient = U50.__Client = undefined;
  var A82 = e61();
  var DE4 = A51();
  var CE4 = B51();
  var B82 = vs();
  var UE4 = $4();
  var C50 = zB();
  var EE4 = aY();
  var $E4 = y6();
  var Q82 = g4();
  var G82 = u4();
  Object.defineProperty(U50, "__Client", {
    enumerable: true,
    get: function () {
      return G82.Client;
    }
  });
  var Z82 = F50();
  var wE4 = E51();
  var qE4 = c52();
  var NE4 = e52();
  class Y82 extends G82.Client {
    config;
    constructor(...[A]) {
      let B = qE4.getRuntimeConfig(A || {});
      super(B);
      this.initConfig = B;
      let Q = wE4.resolveClientEndpointParameters(B);
      let Z = B82.resolveUserAgentConfig(Q);
      let G = Q82.resolveRetryConfig(Z);
      let Y = UE4.resolveRegionConfig(G);
      let I = A82.resolveHostHeaderConfig(Y);
      let W = $E4.resolveEndpointConfig(I);
      let J = Z82.resolveHttpAuthSchemeConfig(W);
      let X = NE4.resolveRuntimeExtensions(J, A?.extensions || []);
      this.config = X;
      this.middlewareStack.use(B82.getUserAgentPlugin(this.config));
      this.middlewareStack.use(Q82.getRetryPlugin(this.config));
      this.middlewareStack.use(EE4.getContentLengthPlugin(this.config));
      this.middlewareStack.use(A82.getHostHeaderPlugin(this.config));
      this.middlewareStack.use(DE4.getLoggerPlugin(this.config));
      this.middlewareStack.use(CE4.getRecursionDetectionPlugin(this.config));
      this.middlewareStack.use(C50.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
        httpAuthSchemeParametersProvider: Z82.defaultSTSHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async F => new C50.DefaultIdentityProviderConfig({
          "aws.auth#sigv4": F.credentials
        })
      }));
      this.middlewareStack.use(C50.getHttpSigningPlugin(this.config));
    }
    destroy() {
      super.destroy();
    }
  }
  U50.STSClient = Y82;
}