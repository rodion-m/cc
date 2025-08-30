ZTA => {
  Object.defineProperty(ZTA, "__esModule", {
    value: true
  });
  ZTA.getRuntimeConfig = undefined;
  var sj9 = Th();
  var rj9 = sj9.__importDefault(T10());
  var eRA = MW();
  var ATA = d91();
  var MU1 = $4();
  var oj9 = oY();
  var BTA = g4();
  var fh = IZ();
  var QTA = y7();
  var tj9 = tY();
  var ej9 = eG();
  var Ay9 = tRA();
  var By9 = V6();
  var Qy9 = eY();
  var Zy9 = V6();
  var Gy9 = A => {
    Zy9.emitWarningIfUnsupportedVersion(process.version);
    let B = Qy9.resolveDefaultsModeConfig(A);
    let Q = () => B().then(By9.loadConfigsForDefaultMode);
    let Z = Ay9.getRuntimeConfig(A);
    eRA.emitWarningIfUnsupportedVersion(process.version);
    let G = {
      profile: A?.profile,
      logger: Z.logger
    };
    return {
      ...Z,
      ...A,
      runtime: "node",
      defaultsMode: B,
      authSchemePreference: A?.authSchemePreference ?? fh.loadConfig(eRA.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, G),
      bodyLengthChecker: A?.bodyLengthChecker ?? tj9.calculateBodyLength,
      defaultUserAgentProvider: A?.defaultUserAgentProvider ?? ATA.createDefaultUserAgentProvider({
        serviceId: Z.serviceId,
        clientVersion: rj9.default.version
      }),
      maxAttempts: A?.maxAttempts ?? fh.loadConfig(BTA.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
      region: A?.region ?? fh.loadConfig(MU1.NODE_REGION_CONFIG_OPTIONS, {
        ...MU1.NODE_REGION_CONFIG_FILE_OPTIONS,
        ...G
      }),
      requestHandler: QTA.NodeHttpHandler.create(A?.requestHandler ?? Q),
      retryMode: A?.retryMode ?? fh.loadConfig({
        ...BTA.NODE_RETRY_MODE_CONFIG_OPTIONS,
        default: async () => (await Q()).retryMode || ej9.DEFAULT_RETRY_MODE
      }, A),
      sha256: A?.sha256 ?? oj9.Hash.bind(null, "sha256"),
      streamCollector: A?.streamCollector ?? QTA.streamCollector,
      useDualstackEndpoint: A?.useDualstackEndpoint ?? fh.loadConfig(MU1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, G),
      useFipsEndpoint: A?.useFipsEndpoint ?? fh.loadConfig(MU1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, G),
      userAgentAppId: A?.userAgentAppId ?? fh.loadConfig(ATA.NODE_APP_ID_CONFIG_OPTIONS, G)
    };
  };
  ZTA.getRuntimeConfig = Gy9;
}