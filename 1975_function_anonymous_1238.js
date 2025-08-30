pJ2 => {
  Object.defineProperty(pJ2, "__esModule", {
    value: true
  });
  pJ2.getRuntimeConfig = undefined;
  var fS4 = xg();
  var hS4 = fS4.__importDefault(t70());
  var mJ2 = kW();
  var dJ2 = j51();
  var EL1 = $4();
  var gS4 = oY();
  var cJ2 = g4();
  var gg = IZ();
  var lJ2 = y7();
  var uS4 = tY();
  var mS4 = eG();
  var dS4 = uJ2();
  var cS4 = K6();
  var lS4 = eY();
  var pS4 = K6();
  var iS4 = A => {
    pS4.emitWarningIfUnsupportedVersion(process.version);
    let B = lS4.resolveDefaultsModeConfig(A);
    let Q = () => B().then(cS4.loadConfigsForDefaultMode);
    let Z = dS4.getRuntimeConfig(A);
    mJ2.emitWarningIfUnsupportedVersion(process.version);
    let G = {
      profile: A?.profile,
      logger: Z.logger
    };
    return {
      ...Z,
      ...A,
      runtime: "node",
      defaultsMode: B,
      authSchemePreference: A?.authSchemePreference ?? gg.loadConfig(mJ2.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, G),
      bodyLengthChecker: A?.bodyLengthChecker ?? uS4.calculateBodyLength,
      defaultUserAgentProvider: A?.defaultUserAgentProvider ?? dJ2.createDefaultUserAgentProvider({
        serviceId: Z.serviceId,
        clientVersion: hS4.default.version
      }),
      maxAttempts: A?.maxAttempts ?? gg.loadConfig(cJ2.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
      region: A?.region ?? gg.loadConfig(EL1.NODE_REGION_CONFIG_OPTIONS, {
        ...EL1.NODE_REGION_CONFIG_FILE_OPTIONS,
        ...G
      }),
      requestHandler: lJ2.NodeHttpHandler.create(A?.requestHandler ?? Q),
      retryMode: A?.retryMode ?? gg.loadConfig({
        ...cJ2.NODE_RETRY_MODE_CONFIG_OPTIONS,
        default: async () => (await Q()).retryMode || mS4.DEFAULT_RETRY_MODE
      }, A),
      sha256: A?.sha256 ?? gS4.Hash.bind(null, "sha256"),
      streamCollector: A?.streamCollector ?? lJ2.streamCollector,
      useDualstackEndpoint: A?.useDualstackEndpoint ?? gg.loadConfig(EL1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, G),
      useFipsEndpoint: A?.useFipsEndpoint ?? gg.loadConfig(EL1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, G),
      userAgentAppId: A?.userAgentAppId ?? gg.loadConfig(dJ2.NODE_APP_ID_CONFIG_OPTIONS, G)
    };
  };
  pJ2.getRuntimeConfig = iS4;
}