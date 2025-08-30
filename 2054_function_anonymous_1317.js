qw2 => {
  Object.defineProperty(qw2, "__esModule", {
    value: true
  });
  qw2.getRuntimeConfig = undefined;
  var Bp4 = _g();
  var Qp4 = Bp4.__importDefault(GG0());
  var Uw2 = iK();
  var Ew2 = DM1();
  var kM1 = $4();
  var Zp4 = oY();
  var $w2 = g4();
  var rg = IZ();
  var ww2 = y7();
  var Gp4 = tY();
  var Yp4 = eG();
  var Ip4 = Cw2();
  var Wp4 = k5();
  var Jp4 = eY();
  var Xp4 = k5();
  var Fp4 = A => {
    Xp4.emitWarningIfUnsupportedVersion(process.version);
    let B = Jp4.resolveDefaultsModeConfig(A);
    let Q = () => B().then(Wp4.loadConfigsForDefaultMode);
    let Z = Ip4.getRuntimeConfig(A);
    Uw2.emitWarningIfUnsupportedVersion(process.version);
    let G = {
      profile: A?.profile,
      logger: Z.logger
    };
    return {
      ...Z,
      ...A,
      runtime: "node",
      defaultsMode: B,
      authSchemePreference: A?.authSchemePreference ?? rg.loadConfig(Uw2.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, G),
      bodyLengthChecker: A?.bodyLengthChecker ?? Gp4.calculateBodyLength,
      defaultUserAgentProvider: A?.defaultUserAgentProvider ?? Ew2.createDefaultUserAgentProvider({
        serviceId: Z.serviceId,
        clientVersion: Qp4.default.version
      }),
      maxAttempts: A?.maxAttempts ?? rg.loadConfig($w2.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
      region: A?.region ?? rg.loadConfig(kM1.NODE_REGION_CONFIG_OPTIONS, {
        ...kM1.NODE_REGION_CONFIG_FILE_OPTIONS,
        ...G
      }),
      requestHandler: ww2.NodeHttpHandler.create(A?.requestHandler ?? Q),
      retryMode: A?.retryMode ?? rg.loadConfig({
        ...$w2.NODE_RETRY_MODE_CONFIG_OPTIONS,
        default: async () => (await Q()).retryMode || Yp4.DEFAULT_RETRY_MODE
      }, A),
      sha256: A?.sha256 ?? Zp4.Hash.bind(null, "sha256"),
      streamCollector: A?.streamCollector ?? ww2.streamCollector,
      useDualstackEndpoint: A?.useDualstackEndpoint ?? rg.loadConfig(kM1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, G),
      useFipsEndpoint: A?.useFipsEndpoint ?? rg.loadConfig(kM1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, G),
      userAgentAppId: A?.userAgentAppId ?? rg.loadConfig(Ew2.NODE_APP_ID_CONFIG_OPTIONS, G)
    };
  };
  qw2.getRuntimeConfig = Fp4;
}