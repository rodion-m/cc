H$2 => {
  Object.defineProperty(H$2, "__esModule", {
    value: true
  });
  H$2.getRuntimeConfig = undefined;
  var ic4 = _g();
  var nc4 = ic4.__importDefault(fE2());
  var X$2 = iK();
  var F$2 = DM1();
  var MM1 = $4();
  var ac4 = oY();
  var V$2 = g4();
  var sg = IZ();
  var K$2 = y7();
  var sc4 = tY();
  var rc4 = eG();
  var oc4 = J$2();
  var tc4 = k5();
  var ec4 = eY();
  var Al4 = k5();
  var Bl4 = A => {
    Al4.emitWarningIfUnsupportedVersion(process.version);
    let B = ec4.resolveDefaultsModeConfig(A);
    let Q = () => B().then(tc4.loadConfigsForDefaultMode);
    let Z = oc4.getRuntimeConfig(A);
    X$2.emitWarningIfUnsupportedVersion(process.version);
    let G = {
      profile: A?.profile,
      logger: Z.logger
    };
    return {
      ...Z,
      ...A,
      runtime: "node",
      defaultsMode: B,
      authSchemePreference: A?.authSchemePreference ?? sg.loadConfig(X$2.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, G),
      bodyLengthChecker: A?.bodyLengthChecker ?? sc4.calculateBodyLength,
      defaultUserAgentProvider: A?.defaultUserAgentProvider ?? F$2.createDefaultUserAgentProvider({
        serviceId: Z.serviceId,
        clientVersion: nc4.default.version
      }),
      maxAttempts: A?.maxAttempts ?? sg.loadConfig(V$2.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
      region: A?.region ?? sg.loadConfig(MM1.NODE_REGION_CONFIG_OPTIONS, {
        ...MM1.NODE_REGION_CONFIG_FILE_OPTIONS,
        ...G
      }),
      requestHandler: K$2.NodeHttpHandler.create(A?.requestHandler ?? Q),
      retryMode: A?.retryMode ?? sg.loadConfig({
        ...V$2.NODE_RETRY_MODE_CONFIG_OPTIONS,
        default: async () => (await Q()).retryMode || rc4.DEFAULT_RETRY_MODE
      }, A),
      sha256: A?.sha256 ?? ac4.Hash.bind(null, "sha256"),
      streamCollector: A?.streamCollector ?? K$2.streamCollector,
      useDualstackEndpoint: A?.useDualstackEndpoint ?? sg.loadConfig(MM1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, G),
      useFipsEndpoint: A?.useFipsEndpoint ?? sg.loadConfig(MM1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, G),
      userAgentAppId: A?.userAgentAppId ?? sg.loadConfig(F$2.NODE_APP_ID_CONFIG_OPTIONS, G)
    };
  };
  H$2.getRuntimeConfig = Bl4;
}