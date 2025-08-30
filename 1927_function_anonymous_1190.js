l72 => {
  Object.defineProperty(l72, "__esModule", {
    value: true
  });
  l72.getRuntimeConfig = undefined;
  var hw4 = Ng();
  var gw4 = hw4.__importDefault(mQ2());
  var X80 = SW();
  var u72 = W72();
  var m72 = J51();
  var NN1 = $4();
  var uw4 = zB();
  var mw4 = oY();
  var d72 = g4();
  var yg = IZ();
  var c72 = y7();
  var dw4 = tY();
  var cw4 = eG();
  var lw4 = g72();
  var pw4 = u4();
  var iw4 = eY();
  var nw4 = u4();
  var aw4 = A => {
    nw4.emitWarningIfUnsupportedVersion(process.version);
    let B = iw4.resolveDefaultsModeConfig(A);
    let Q = () => B().then(pw4.loadConfigsForDefaultMode);
    let Z = lw4.getRuntimeConfig(A);
    X80.emitWarningIfUnsupportedVersion(process.version);
    let G = {
      profile: A?.profile,
      logger: Z.logger
    };
    return {
      ...Z,
      ...A,
      runtime: "node",
      defaultsMode: B,
      authSchemePreference: A?.authSchemePreference ?? yg.loadConfig(X80.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, G),
      bodyLengthChecker: A?.bodyLengthChecker ?? dw4.calculateBodyLength,
      credentialDefaultProvider: A?.credentialDefaultProvider ?? u72.defaultProvider,
      defaultUserAgentProvider: A?.defaultUserAgentProvider ?? m72.createDefaultUserAgentProvider({
        serviceId: Z.serviceId,
        clientVersion: gw4.default.version
      }),
      httpAuthSchemes: A?.httpAuthSchemes ?? [{
        schemeId: "aws.auth#sigv4",
        identityProvider: Y => Y.getIdentityProvider("aws.auth#sigv4") || (async I => await u72.defaultProvider(I?.__config || {})()),
        signer: new X80.AwsSdkSigV4Signer()
      }, {
        schemeId: "smithy.api#noAuth",
        identityProvider: Y => Y.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
        signer: new uw4.NoAuthSigner()
      }],
      maxAttempts: A?.maxAttempts ?? yg.loadConfig(d72.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
      region: A?.region ?? yg.loadConfig(NN1.NODE_REGION_CONFIG_OPTIONS, {
        ...NN1.NODE_REGION_CONFIG_FILE_OPTIONS,
        ...G
      }),
      requestHandler: c72.NodeHttpHandler.create(A?.requestHandler ?? Q),
      retryMode: A?.retryMode ?? yg.loadConfig({
        ...d72.NODE_RETRY_MODE_CONFIG_OPTIONS,
        default: async () => (await Q()).retryMode || cw4.DEFAULT_RETRY_MODE
      }, A),
      sha256: A?.sha256 ?? mw4.Hash.bind(null, "sha256"),
      streamCollector: A?.streamCollector ?? c72.streamCollector,
      useDualstackEndpoint: A?.useDualstackEndpoint ?? yg.loadConfig(NN1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, G),
      useFipsEndpoint: A?.useFipsEndpoint ?? yg.loadConfig(NN1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, G),
      userAgentAppId: A?.userAgentAppId ?? yg.loadConfig(m72.NODE_APP_ID_CONFIG_OPTIONS, G)
    };
  };
  l72.getRuntimeConfig = aw4;
}