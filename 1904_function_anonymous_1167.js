J62 => {
  Object.defineProperty(J62, "__esModule", {
    value: true
  });
  J62.getRuntimeConfig = undefined;
  var FC4 = Ng();
  var VC4 = FC4.__importDefault(e60());
  var G62 = SW();
  var Y62 = J51();
  var KN1 = $4();
  var KC4 = oY();
  var I62 = g4();
  var Tg = IZ();
  var W62 = y7();
  var HC4 = tY();
  var zC4 = eG();
  var DC4 = Z62();
  var CC4 = u4();
  var UC4 = eY();
  var EC4 = u4();
  var $C4 = A => {
    EC4.emitWarningIfUnsupportedVersion(process.version);
    let B = UC4.resolveDefaultsModeConfig(A);
    let Q = () => B().then(CC4.loadConfigsForDefaultMode);
    let Z = DC4.getRuntimeConfig(A);
    G62.emitWarningIfUnsupportedVersion(process.version);
    let G = {
      profile: A?.profile,
      logger: Z.logger
    };
    return {
      ...Z,
      ...A,
      runtime: "node",
      defaultsMode: B,
      authSchemePreference: A?.authSchemePreference ?? Tg.loadConfig(G62.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, G),
      bodyLengthChecker: A?.bodyLengthChecker ?? HC4.calculateBodyLength,
      defaultUserAgentProvider: A?.defaultUserAgentProvider ?? Y62.createDefaultUserAgentProvider({
        serviceId: Z.serviceId,
        clientVersion: VC4.default.version
      }),
      maxAttempts: A?.maxAttempts ?? Tg.loadConfig(I62.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
      region: A?.region ?? Tg.loadConfig(KN1.NODE_REGION_CONFIG_OPTIONS, {
        ...KN1.NODE_REGION_CONFIG_FILE_OPTIONS,
        ...G
      }),
      requestHandler: W62.NodeHttpHandler.create(A?.requestHandler ?? Q),
      retryMode: A?.retryMode ?? Tg.loadConfig({
        ...I62.NODE_RETRY_MODE_CONFIG_OPTIONS,
        default: async () => (await Q()).retryMode || zC4.DEFAULT_RETRY_MODE
      }, A),
      sha256: A?.sha256 ?? KC4.Hash.bind(null, "sha256"),
      streamCollector: A?.streamCollector ?? W62.streamCollector,
      useDualstackEndpoint: A?.useDualstackEndpoint ?? Tg.loadConfig(KN1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, G),
      useFipsEndpoint: A?.useFipsEndpoint ?? Tg.loadConfig(KN1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, G),
      userAgentAppId: A?.userAgentAppId ?? Tg.loadConfig(Y62.NODE_APP_ID_CONFIG_OPTIONS, G)
    };
  };
  J62.getRuntimeConfig = $C4;
}