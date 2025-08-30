RB0 => {
  Object.defineProperty(RB0, "__esModule", {
    value: true
  });
  RB0.STSClient = RB0.__Client = undefined;
  var TpA = X41();
  var oA4 = F41();
  var tA4 = V41();
  var PpA = tn();
  var eA4 = $4();
  var OB0 = zB();
  var A24 = aY();
  var B24 = y6();
  var SpA = g4();
  var ypA = qG();
  Object.defineProperty(RB0, "__Client", {
    enumerable: true,
    get: function () {
      return ypA.Client;
    }
  });
  var jpA = wB0();
  var Q24 = h41();
  var Z24 = CpA();
  var G24 = RpA();
  class kpA extends ypA.Client {
    config;
    constructor(...[A]) {
      let B = Z24.getRuntimeConfig(A || {});
      super(B);
      this.initConfig = B;
      let Q = Q24.resolveClientEndpointParameters(B);
      let Z = PpA.resolveUserAgentConfig(Q);
      let G = SpA.resolveRetryConfig(Z);
      let Y = eA4.resolveRegionConfig(G);
      let I = TpA.resolveHostHeaderConfig(Y);
      let W = B24.resolveEndpointConfig(I);
      let J = jpA.resolveHttpAuthSchemeConfig(W);
      let X = G24.resolveRuntimeExtensions(J, A?.extensions || []);
      this.config = X;
      this.middlewareStack.use(PpA.getUserAgentPlugin(this.config));
      this.middlewareStack.use(SpA.getRetryPlugin(this.config));
      this.middlewareStack.use(A24.getContentLengthPlugin(this.config));
      this.middlewareStack.use(TpA.getHostHeaderPlugin(this.config));
      this.middlewareStack.use(oA4.getLoggerPlugin(this.config));
      this.middlewareStack.use(tA4.getRecursionDetectionPlugin(this.config));
      this.middlewareStack.use(OB0.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
        httpAuthSchemeParametersProvider: jpA.defaultSTSHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async F => new OB0.DefaultIdentityProviderConfig({
          "aws.auth#sigv4": F.credentials
        })
      }));
      this.middlewareStack.use(OB0.getHttpSigningPlugin(this.config));
    }
    destroy() {
      super.destroy();
    }
  }
  RB0.STSClient = kpA;
}