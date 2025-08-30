zpA => {
  Object.defineProperty(zpA, "__esModule", {
    value: true
  });
  zpA.getRuntimeConfig = undefined;
  var bA4 = YB0();
  var fA4 = bA4.__importDefault(IB0());
  var FpA = OW();
  var VpA = $41();
  var O$1 = $4();
  var hA4 = zB();
  var gA4 = oY();
  var KpA = g4();
  var Ea = IZ();
  var HpA = y7();
  var uA4 = tY();
  var mA4 = eG();
  var dA4 = XpA();
  var cA4 = qG();
  var lA4 = eY();
  var pA4 = qG();
  var iA4 = A => {
    pA4.emitWarningIfUnsupportedVersion(process.version);
    let B = lA4.resolveDefaultsModeConfig(A);
    let Q = () => B().then(cA4.loadConfigsForDefaultMode);
    let Z = dA4.getRuntimeConfig(A);
    FpA.emitWarningIfUnsupportedVersion(process.version);
    let G = {
      profile: A?.profile
    };
    return {
      ...Z,
      ...A,
      runtime: "node",
      defaultsMode: B,
      bodyLengthChecker: A?.bodyLengthChecker ?? uA4.calculateBodyLength,
      defaultUserAgentProvider: A?.defaultUserAgentProvider ?? VpA.createDefaultUserAgentProvider({
        serviceId: Z.serviceId,
        clientVersion: fA4.default.version
      }),
      httpAuthSchemes: A?.httpAuthSchemes ?? [{
        schemeId: "aws.auth#sigv4",
        identityProvider: Y => Y.getIdentityProvider("aws.auth#sigv4") || (async I => await A.credentialDefaultProvider(I?.__config || {})()),
        signer: new FpA.AwsSdkSigV4Signer()
      }, {
        schemeId: "smithy.api#noAuth",
        identityProvider: Y => Y.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
        signer: new hA4.NoAuthSigner()
      }],
      maxAttempts: A?.maxAttempts ?? Ea.loadConfig(KpA.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
      region: A?.region ?? Ea.loadConfig(O$1.NODE_REGION_CONFIG_OPTIONS, {
        ...O$1.NODE_REGION_CONFIG_FILE_OPTIONS,
        ...G
      }),
      requestHandler: HpA.NodeHttpHandler.create(A?.requestHandler ?? Q),
      retryMode: A?.retryMode ?? Ea.loadConfig({
        ...KpA.NODE_RETRY_MODE_CONFIG_OPTIONS,
        default: async () => (await Q()).retryMode || mA4.DEFAULT_RETRY_MODE
      }, A),
      sha256: A?.sha256 ?? gA4.Hash.bind(null, "sha256"),
      streamCollector: A?.streamCollector ?? HpA.streamCollector,
      useDualstackEndpoint: A?.useDualstackEndpoint ?? Ea.loadConfig(O$1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, G),
      useFipsEndpoint: A?.useFipsEndpoint ?? Ea.loadConfig(O$1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, G),
      userAgentAppId: A?.userAgentAppId ?? Ea.loadConfig(VpA.NODE_APP_ID_CONFIG_OPTIONS, G)
    };
  };
  zpA.getRuntimeConfig = iA4;
}