im2 => {
  Object.defineProperty(im2, "__esModule", {
    value: true
  });
  im2.getRuntimeConfig = undefined;
  var uJ6 = Fg2();
  var mJ6 = uJ6.__importDefault(Vg2());
  var dJ6 = OW();
  var cJ6 = zQ0();
  var lJ6 = Ou2();
  var cm2 = $41();
  var FS1 = $4();
  var pJ6 = bu2();
  var iJ6 = oY();
  var lm2 = g4();
  var Nt = IZ();
  var pm2 = y7();
  var nJ6 = tY();
  var aJ6 = eG();
  var sJ6 = dm2();
  var rJ6 = K31();
  var oJ6 = eY();
  var tJ6 = K31();
  var eJ6 = A => {
    tJ6.emitWarningIfUnsupportedVersion(process.version);
    let B = oJ6.resolveDefaultsModeConfig(A);
    let Q = () => B().then(rJ6.loadConfigsForDefaultMode);
    let Z = sJ6.getRuntimeConfig(A);
    dJ6.emitWarningIfUnsupportedVersion(process.version);
    let G = {
      profile: A?.profile
    };
    return {
      ...Z,
      ...A,
      runtime: "node",
      defaultsMode: B,
      bodyLengthChecker: A?.bodyLengthChecker ?? nJ6.calculateBodyLength,
      credentialDefaultProvider: A?.credentialDefaultProvider ?? cJ6.defaultProvider,
      defaultUserAgentProvider: A?.defaultUserAgentProvider ?? cm2.createDefaultUserAgentProvider({
        serviceId: Z.serviceId,
        clientVersion: mJ6.default.version
      }),
      eventStreamPayloadHandlerProvider: A?.eventStreamPayloadHandlerProvider ?? lJ6.eventStreamPayloadHandlerProvider,
      eventStreamSerdeProvider: A?.eventStreamSerdeProvider ?? pJ6.eventStreamSerdeProvider,
      maxAttempts: A?.maxAttempts ?? Nt.loadConfig(lm2.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
      region: A?.region ?? Nt.loadConfig(FS1.NODE_REGION_CONFIG_OPTIONS, {
        ...FS1.NODE_REGION_CONFIG_FILE_OPTIONS,
        ...G
      }),
      requestHandler: pm2.NodeHttpHandler.create(A?.requestHandler ?? Q),
      retryMode: A?.retryMode ?? Nt.loadConfig({
        ...lm2.NODE_RETRY_MODE_CONFIG_OPTIONS,
        default: async () => (await Q()).retryMode || aJ6.DEFAULT_RETRY_MODE
      }, A),
      sha256: A?.sha256 ?? iJ6.Hash.bind(null, "sha256"),
      streamCollector: A?.streamCollector ?? pm2.streamCollector,
      useDualstackEndpoint: A?.useDualstackEndpoint ?? Nt.loadConfig(FS1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, G),
      useFipsEndpoint: A?.useFipsEndpoint ?? Nt.loadConfig(FS1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, G),
      userAgentAppId: A?.userAgentAppId ?? Nt.loadConfig(cm2.NODE_APP_ID_CONFIG_OPTIONS, G)
    };
  };
  im2.getRuntimeConfig = eJ6;
}