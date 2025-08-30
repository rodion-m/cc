m52 => {
  Object.defineProperty(m52, "__esModule", {
    value: true
  });
  m52.getRuntimeConfig = undefined;
  var AE4 = Ng();
  var BE4 = AE4.__importDefault(e60());
  var D50 = SW();
  var h52 = J51();
  var UN1 = $4();
  var QE4 = zB();
  var ZE4 = oY();
  var g52 = g4();
  var Sg = IZ();
  var u52 = y7();
  var GE4 = tY();
  var YE4 = eG();
  var IE4 = f52();
  var WE4 = u4();
  var JE4 = eY();
  var XE4 = u4();
  var FE4 = A => {
    XE4.emitWarningIfUnsupportedVersion(process.version);
    let B = JE4.resolveDefaultsModeConfig(A);
    let Q = () => B().then(WE4.loadConfigsForDefaultMode);
    let Z = IE4.getRuntimeConfig(A);
    D50.emitWarningIfUnsupportedVersion(process.version);
    let G = {
      profile: A?.profile,
      logger: Z.logger
    };
    return {
      ...Z,
      ...A,
      runtime: "node",
      defaultsMode: B,
      authSchemePreference: A?.authSchemePreference ?? Sg.loadConfig(D50.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, G),
      bodyLengthChecker: A?.bodyLengthChecker ?? GE4.calculateBodyLength,
      defaultUserAgentProvider: A?.defaultUserAgentProvider ?? h52.createDefaultUserAgentProvider({
        serviceId: Z.serviceId,
        clientVersion: BE4.default.version
      }),
      httpAuthSchemes: A?.httpAuthSchemes ?? [{
        schemeId: "aws.auth#sigv4",
        identityProvider: Y => Y.getIdentityProvider("aws.auth#sigv4") || (async I => await A.credentialDefaultProvider(I?.__config || {})()),
        signer: new D50.AwsSdkSigV4Signer()
      }, {
        schemeId: "smithy.api#noAuth",
        identityProvider: Y => Y.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
        signer: new QE4.NoAuthSigner()
      }],
      maxAttempts: A?.maxAttempts ?? Sg.loadConfig(g52.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
      region: A?.region ?? Sg.loadConfig(UN1.NODE_REGION_CONFIG_OPTIONS, {
        ...UN1.NODE_REGION_CONFIG_FILE_OPTIONS,
        ...G
      }),
      requestHandler: u52.NodeHttpHandler.create(A?.requestHandler ?? Q),
      retryMode: A?.retryMode ?? Sg.loadConfig({
        ...g52.NODE_RETRY_MODE_CONFIG_OPTIONS,
        default: async () => (await Q()).retryMode || YE4.DEFAULT_RETRY_MODE
      }, A),
      sha256: A?.sha256 ?? ZE4.Hash.bind(null, "sha256"),
      streamCollector: A?.streamCollector ?? u52.streamCollector,
      useDualstackEndpoint: A?.useDualstackEndpoint ?? Sg.loadConfig(UN1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, G),
      useFipsEndpoint: A?.useFipsEndpoint ?? Sg.loadConfig(UN1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, G),
      userAgentAppId: A?.userAgentAppId ?? Sg.loadConfig(h52.NODE_APP_ID_CONFIG_OPTIONS, G)
    };
  };
  m52.getRuntimeConfig = FE4;
}