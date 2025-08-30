cOA => {
  Object.defineProperty(cOA, "__esModule", {
    value: true
  });
  cOA.getRuntimeConfig = undefined;
  var PS9 = Th();
  var SS9 = PS9.__importDefault(nMA());
  var gOA = MW();
  var uOA = d91();
  var DU1 = $4();
  var jS9 = oY();
  var mOA = g4();
  var bh = IZ();
  var dOA = y7();
  var yS9 = tY();
  var kS9 = eG();
  var _S9 = kOA();
  var xS9 = V6();
  var vS9 = eY();
  var bS9 = V6();
  var fS9 = A => {
    bS9.emitWarningIfUnsupportedVersion(process.version);
    let B = vS9.resolveDefaultsModeConfig(A);
    let Q = () => B().then(xS9.loadConfigsForDefaultMode);
    let Z = _S9.getRuntimeConfig(A);
    gOA.emitWarningIfUnsupportedVersion(process.version);
    let G = {
      profile: A?.profile,
      logger: Z.logger
    };
    return {
      ...Z,
      ...A,
      runtime: "node",
      defaultsMode: B,
      authSchemePreference: A?.authSchemePreference ?? bh.loadConfig(gOA.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, G),
      bodyLengthChecker: A?.bodyLengthChecker ?? yS9.calculateBodyLength,
      defaultUserAgentProvider: A?.defaultUserAgentProvider ?? uOA.createDefaultUserAgentProvider({
        serviceId: Z.serviceId,
        clientVersion: SS9.default.version
      }),
      maxAttempts: A?.maxAttempts ?? bh.loadConfig(mOA.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
      region: A?.region ?? bh.loadConfig(DU1.NODE_REGION_CONFIG_OPTIONS, {
        ...DU1.NODE_REGION_CONFIG_FILE_OPTIONS,
        ...G
      }),
      requestHandler: dOA.NodeHttpHandler.create(A?.requestHandler ?? Q),
      retryMode: A?.retryMode ?? bh.loadConfig({
        ...mOA.NODE_RETRY_MODE_CONFIG_OPTIONS,
        default: async () => (await Q()).retryMode || kS9.DEFAULT_RETRY_MODE
      }, A),
      sha256: A?.sha256 ?? jS9.Hash.bind(null, "sha256"),
      streamCollector: A?.streamCollector ?? dOA.streamCollector,
      useDualstackEndpoint: A?.useDualstackEndpoint ?? bh.loadConfig(DU1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, G),
      useFipsEndpoint: A?.useFipsEndpoint ?? bh.loadConfig(DU1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, G),
      userAgentAppId: A?.userAgentAppId ?? bh.loadConfig(uOA.NODE_APP_ID_CONFIG_OPTIONS, G)
    };
  };
  cOA.getRuntimeConfig = fS9;
}