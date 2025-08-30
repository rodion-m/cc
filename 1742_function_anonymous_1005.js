ScA => {
  Object.defineProperty(ScA, "__esModule", {
    value: true
  });
  ScA.getRuntimeConfig = undefined;
  var b14 = YB0();
  var f14 = b14.__importDefault(IB0());
  var h14 = OW();
  var RcA = $41();
  var E$1 = $4();
  var g14 = oY();
  var TcA = g4();
  var Da = IZ();
  var PcA = y7();
  var u14 = tY();
  var m14 = eG();
  var d14 = OcA();
  var c14 = qG();
  var l14 = eY();
  var p14 = qG();
  var i14 = A => {
    p14.emitWarningIfUnsupportedVersion(process.version);
    let B = l14.resolveDefaultsModeConfig(A);
    let Q = () => B().then(c14.loadConfigsForDefaultMode);
    let Z = d14.getRuntimeConfig(A);
    h14.emitWarningIfUnsupportedVersion(process.version);
    let G = {
      profile: A?.profile
    };
    return {
      ...Z,
      ...A,
      runtime: "node",
      defaultsMode: B,
      bodyLengthChecker: A?.bodyLengthChecker ?? u14.calculateBodyLength,
      defaultUserAgentProvider: A?.defaultUserAgentProvider ?? RcA.createDefaultUserAgentProvider({
        serviceId: Z.serviceId,
        clientVersion: f14.default.version
      }),
      maxAttempts: A?.maxAttempts ?? Da.loadConfig(TcA.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
      region: A?.region ?? Da.loadConfig(E$1.NODE_REGION_CONFIG_OPTIONS, {
        ...E$1.NODE_REGION_CONFIG_FILE_OPTIONS,
        ...G
      }),
      requestHandler: PcA.NodeHttpHandler.create(A?.requestHandler ?? Q),
      retryMode: A?.retryMode ?? Da.loadConfig({
        ...TcA.NODE_RETRY_MODE_CONFIG_OPTIONS,
        default: async () => (await Q()).retryMode || m14.DEFAULT_RETRY_MODE
      }, A),
      sha256: A?.sha256 ?? g14.Hash.bind(null, "sha256"),
      streamCollector: A?.streamCollector ?? PcA.streamCollector,
      useDualstackEndpoint: A?.useDualstackEndpoint ?? Da.loadConfig(E$1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, G),
      useFipsEndpoint: A?.useFipsEndpoint ?? Da.loadConfig(E$1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, G),
      userAgentAppId: A?.userAgentAppId ?? Da.loadConfig(RcA.NODE_APP_ID_CONFIG_OPTIONS, G)
    };
  };
  ScA.getRuntimeConfig = i14;
}