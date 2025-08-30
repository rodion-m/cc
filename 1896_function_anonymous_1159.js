a92 => {
  Object.defineProperty(a92, "__esModule", {
    value: true
  });
  a92.getRuntimeConfig = undefined;
  var cz4 = Ng();
  var lz4 = cz4.__importDefault(V92());
  var l92 = SW();
  var p92 = J51();
  var ZN1 = $4();
  var pz4 = oY();
  var i92 = g4();
  var Rg = IZ();
  var n92 = y7();
  var iz4 = tY();
  var nz4 = eG();
  var az4 = c92();
  var sz4 = u4();
  var rz4 = eY();
  var oz4 = u4();
  var tz4 = A => {
    oz4.emitWarningIfUnsupportedVersion(process.version);
    let B = rz4.resolveDefaultsModeConfig(A);
    let Q = () => B().then(sz4.loadConfigsForDefaultMode);
    let Z = az4.getRuntimeConfig(A);
    l92.emitWarningIfUnsupportedVersion(process.version);
    let G = {
      profile: A?.profile,
      logger: Z.logger
    };
    return {
      ...Z,
      ...A,
      runtime: "node",
      defaultsMode: B,
      authSchemePreference: A?.authSchemePreference ?? Rg.loadConfig(l92.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, G),
      bodyLengthChecker: A?.bodyLengthChecker ?? iz4.calculateBodyLength,
      defaultUserAgentProvider: A?.defaultUserAgentProvider ?? p92.createDefaultUserAgentProvider({
        serviceId: Z.serviceId,
        clientVersion: lz4.default.version
      }),
      maxAttempts: A?.maxAttempts ?? Rg.loadConfig(i92.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
      region: A?.region ?? Rg.loadConfig(ZN1.NODE_REGION_CONFIG_OPTIONS, {
        ...ZN1.NODE_REGION_CONFIG_FILE_OPTIONS,
        ...G
      }),
      requestHandler: n92.NodeHttpHandler.create(A?.requestHandler ?? Q),
      retryMode: A?.retryMode ?? Rg.loadConfig({
        ...i92.NODE_RETRY_MODE_CONFIG_OPTIONS,
        default: async () => (await Q()).retryMode || nz4.DEFAULT_RETRY_MODE
      }, A),
      sha256: A?.sha256 ?? pz4.Hash.bind(null, "sha256"),
      streamCollector: A?.streamCollector ?? n92.streamCollector,
      useDualstackEndpoint: A?.useDualstackEndpoint ?? Rg.loadConfig(ZN1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, G),
      useFipsEndpoint: A?.useFipsEndpoint ?? Rg.loadConfig(ZN1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, G),
      userAgentAppId: A?.userAgentAppId ?? Rg.loadConfig(p92.NODE_APP_ID_CONFIG_OPTIONS, G)
    };
  };
  a92.getRuntimeConfig = tz4;
}