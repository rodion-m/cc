BmA => {
  Object.defineProperty(BmA, "__esModule", {
    value: true
  });
  BmA.getRuntimeConfig = undefined;
  var Mo9 = bgA();
  var Oo9 = Mo9.__importDefault(fgA());
  var Ro9 = OW();
  var tuA = $41();
  var eE1 = $4();
  var To9 = oY();
  var euA = g4();
  var Ia = IZ();
  var AmA = y7();
  var Po9 = tY();
  var So9 = eG();
  var jo9 = ouA();
  var yo9 = M41();
  var ko9 = eY();
  var _o9 = M41();
  var xo9 = A => {
    _o9.emitWarningIfUnsupportedVersion(process.version);
    let B = ko9.resolveDefaultsModeConfig(A);
    let Q = () => B().then(yo9.loadConfigsForDefaultMode);
    let Z = jo9.getRuntimeConfig(A);
    Ro9.emitWarningIfUnsupportedVersion(process.version);
    let G = {
      profile: A?.profile
    };
    return {
      ...Z,
      ...A,
      runtime: "node",
      defaultsMode: B,
      bodyLengthChecker: A?.bodyLengthChecker ?? Po9.calculateBodyLength,
      defaultUserAgentProvider: A?.defaultUserAgentProvider ?? tuA.createDefaultUserAgentProvider({
        serviceId: Z.serviceId,
        clientVersion: Oo9.default.version
      }),
      maxAttempts: A?.maxAttempts ?? Ia.loadConfig(euA.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
      region: A?.region ?? Ia.loadConfig(eE1.NODE_REGION_CONFIG_OPTIONS, {
        ...eE1.NODE_REGION_CONFIG_FILE_OPTIONS,
        ...G
      }),
      requestHandler: AmA.NodeHttpHandler.create(A?.requestHandler ?? Q),
      retryMode: A?.retryMode ?? Ia.loadConfig({
        ...euA.NODE_RETRY_MODE_CONFIG_OPTIONS,
        default: async () => (await Q()).retryMode || So9.DEFAULT_RETRY_MODE
      }, A),
      sha256: A?.sha256 ?? To9.Hash.bind(null, "sha256"),
      streamCollector: A?.streamCollector ?? AmA.streamCollector,
      useDualstackEndpoint: A?.useDualstackEndpoint ?? Ia.loadConfig(eE1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, G),
      useFipsEndpoint: A?.useFipsEndpoint ?? Ia.loadConfig(eE1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, G),
      userAgentAppId: A?.userAgentAppId ?? Ia.loadConfig(tuA.NODE_APP_ID_CONFIG_OPTIONS, G)
    };
  };
  BmA.getRuntimeConfig = xo9;
}