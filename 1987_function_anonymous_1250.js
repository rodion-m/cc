C30 => {
  Object.defineProperty(C30, "__esModule", {
    value: true
  });
  C30.STSClient = C30.__Client = undefined;
  var fF2 = N51();
  var dy4 = L51();
  var cy4 = M51();
  var hF2 = Er();
  var ly4 = $4();
  var D30 = zB();
  var py4 = aY();
  var iy4 = y6();
  var gF2 = g4();
  var mF2 = K6();
  Object.defineProperty(C30, "__Client", {
    enumerable: true,
    get: function () {
      return mF2.Client;
    }
  });
  var uF2 = X30();
  var ny4 = u51();
  var ay4 = RF2();
  var sy4 = bF2();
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
  C30.STSClient = dF2;
}