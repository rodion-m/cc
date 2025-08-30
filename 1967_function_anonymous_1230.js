yW2 => {
  Object.defineProperty(yW2, "__esModule", {
    value: true
  });
  yW2.getRuntimeConfig = undefined;
  var CP4 = xg();
  var UP4 = CP4.__importDefault(aI2());
  var TW2 = kW();
  var PW2 = j51();
  var XL1 = $4();
  var EP4 = oY();
  var SW2 = g4();
  var hg = IZ();
  var jW2 = y7();
  var $P4 = tY();
  var wP4 = eG();
  var qP4 = RW2();
  var NP4 = K6();
  var LP4 = eY();
  var MP4 = K6();
  var OP4 = A => {
    MP4.emitWarningIfUnsupportedVersion(process.version);
    let B = LP4.resolveDefaultsModeConfig(A);
    let Q = () => B().then(NP4.loadConfigsForDefaultMode);
    let Z = qP4.getRuntimeConfig(A);
    TW2.emitWarningIfUnsupportedVersion(process.version);
    let G = {
      profile: A?.profile,
      logger: Z.logger
    };
    return {
      ...Z,
      ...A,
      runtime: "node",
      defaultsMode: B,
      authSchemePreference: A?.authSchemePreference ?? hg.loadConfig(TW2.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, G),
      bodyLengthChecker: A?.bodyLengthChecker ?? $P4.calculateBodyLength,
      defaultUserAgentProvider: A?.defaultUserAgentProvider ?? PW2.createDefaultUserAgentProvider({
        serviceId: Z.serviceId,
        clientVersion: UP4.default.version
      }),
      maxAttempts: A?.maxAttempts ?? hg.loadConfig(SW2.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
      region: A?.region ?? hg.loadConfig(XL1.NODE_REGION_CONFIG_OPTIONS, {
        ...XL1.NODE_REGION_CONFIG_FILE_OPTIONS,
        ...G
      }),
      requestHandler: jW2.NodeHttpHandler.create(A?.requestHandler ?? Q),
      retryMode: A?.retryMode ?? hg.loadConfig({
        ...SW2.NODE_RETRY_MODE_CONFIG_OPTIONS,
        default: async () => (await Q()).retryMode || wP4.DEFAULT_RETRY_MODE
      }, A),
      sha256: A?.sha256 ?? EP4.Hash.bind(null, "sha256"),
      streamCollector: A?.streamCollector ?? jW2.streamCollector,
      useDualstackEndpoint: A?.useDualstackEndpoint ?? hg.loadConfig(XL1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, G),
      useFipsEndpoint: A?.useFipsEndpoint ?? hg.loadConfig(XL1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, G),
      userAgentAppId: A?.userAgentAppId ?? hg.loadConfig(PW2.NODE_APP_ID_CONFIG_OPTIONS, G)
    };
  };
  yW2.getRuntimeConfig = OP4;
}