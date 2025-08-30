wK2 => {
  Object.defineProperty(wK2, "__esModule", {
    value: true
  });
  wK2.getRuntimeConfig = undefined;
  var Vx4 = xg();
  var Kx4 = Vx4.__importDefault(MI2());
  var CK2 = kW();
  var Hx4 = lV2();
  var UK2 = j51();
  var PL1 = $4();
  var zx4 = oY();
  var EK2 = g4();
  var cg = IZ();
  var $K2 = y7();
  var Dx4 = tY();
  var Cx4 = eG();
  var Ux4 = DK2();
  var Ex4 = K6();
  var $x4 = eY();
  var wx4 = K6();
  var qx4 = A => {
    wx4.emitWarningIfUnsupportedVersion(process.version);
    let B = $x4.resolveDefaultsModeConfig(A);
    let Q = () => B().then(Ex4.loadConfigsForDefaultMode);
    let Z = Ux4.getRuntimeConfig(A);
    CK2.emitWarningIfUnsupportedVersion(process.version);
    let G = {
      profile: A?.profile,
      logger: Z.logger
    };
    return {
      ...Z,
      ...A,
      runtime: "node",
      defaultsMode: B,
      authSchemePreference: A?.authSchemePreference ?? cg.loadConfig(CK2.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, G),
      bodyLengthChecker: A?.bodyLengthChecker ?? Dx4.calculateBodyLength,
      credentialDefaultProvider: A?.credentialDefaultProvider ?? Hx4.defaultProvider,
      defaultUserAgentProvider: A?.defaultUserAgentProvider ?? UK2.createDefaultUserAgentProvider({
        serviceId: Z.serviceId,
        clientVersion: Kx4.default.version
      }),
      maxAttempts: A?.maxAttempts ?? cg.loadConfig(EK2.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
      region: A?.region ?? cg.loadConfig(PL1.NODE_REGION_CONFIG_OPTIONS, {
        ...PL1.NODE_REGION_CONFIG_FILE_OPTIONS,
        ...G
      }),
      requestHandler: $K2.NodeHttpHandler.create(A?.requestHandler ?? Q),
      retryMode: A?.retryMode ?? cg.loadConfig({
        ...EK2.NODE_RETRY_MODE_CONFIG_OPTIONS,
        default: async () => (await Q()).retryMode || Cx4.DEFAULT_RETRY_MODE
      }, A),
      sha256: A?.sha256 ?? zx4.Hash.bind(null, "sha256"),
      streamCollector: A?.streamCollector ?? $K2.streamCollector,
      useDualstackEndpoint: A?.useDualstackEndpoint ?? cg.loadConfig(PL1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, G),
      useFipsEndpoint: A?.useFipsEndpoint ?? cg.loadConfig(PL1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, G),
      userAgentAppId: A?.userAgentAppId ?? cg.loadConfig(UK2.NODE_APP_ID_CONFIG_OPTIONS, G)
    };
  };
  wK2.getRuntimeConfig = qx4;
}