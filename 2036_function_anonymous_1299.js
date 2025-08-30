jU2 => {
  Object.defineProperty(jU2, "__esModule", {
    value: true
  });
  jU2.getRuntimeConfig = undefined;
  var _m4 = _g();
  var xm4 = _m4.__importDefault(GG0());
  var FG0 = iK();
  var TU2 = DM1();
  var CM1 = $4();
  var vm4 = zB();
  var bm4 = oY();
  var PU2 = g4();
  var ag = IZ();
  var SU2 = y7();
  var fm4 = tY();
  var hm4 = eG();
  var gm4 = RU2();
  var um4 = k5();
  var mm4 = eY();
  var dm4 = k5();
  var cm4 = A => {
    dm4.emitWarningIfUnsupportedVersion(process.version);
    let B = mm4.resolveDefaultsModeConfig(A);
    let Q = () => B().then(um4.loadConfigsForDefaultMode);
    let Z = gm4.getRuntimeConfig(A);
    FG0.emitWarningIfUnsupportedVersion(process.version);
    let G = {
      profile: A?.profile,
      logger: Z.logger
    };
    return {
      ...Z,
      ...A,
      runtime: "node",
      defaultsMode: B,
      authSchemePreference: A?.authSchemePreference ?? ag.loadConfig(FG0.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, G),
      bodyLengthChecker: A?.bodyLengthChecker ?? fm4.calculateBodyLength,
      defaultUserAgentProvider: A?.defaultUserAgentProvider ?? TU2.createDefaultUserAgentProvider({
        serviceId: Z.serviceId,
        clientVersion: xm4.default.version
      }),
      httpAuthSchemes: A?.httpAuthSchemes ?? [{
        schemeId: "aws.auth#sigv4",
        identityProvider: Y => Y.getIdentityProvider("aws.auth#sigv4") || (async I => await A.credentialDefaultProvider(I?.__config || {})()),
        signer: new FG0.AwsSdkSigV4Signer()
      }, {
        schemeId: "smithy.api#noAuth",
        identityProvider: Y => Y.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
        signer: new vm4.NoAuthSigner()
      }],
      maxAttempts: A?.maxAttempts ?? ag.loadConfig(PU2.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
      region: A?.region ?? ag.loadConfig(CM1.NODE_REGION_CONFIG_OPTIONS, {
        ...CM1.NODE_REGION_CONFIG_FILE_OPTIONS,
        ...G
      }),
      requestHandler: SU2.NodeHttpHandler.create(A?.requestHandler ?? Q),
      retryMode: A?.retryMode ?? ag.loadConfig({
        ...PU2.NODE_RETRY_MODE_CONFIG_OPTIONS,
        default: async () => (await Q()).retryMode || hm4.DEFAULT_RETRY_MODE
      }, A),
      sha256: A?.sha256 ?? bm4.Hash.bind(null, "sha256"),
      streamCollector: A?.streamCollector ?? SU2.streamCollector,
      useDualstackEndpoint: A?.useDualstackEndpoint ?? ag.loadConfig(CM1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, G),
      useFipsEndpoint: A?.useFipsEndpoint ?? ag.loadConfig(CM1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, G),
      userAgentAppId: A?.userAgentAppId ?? ag.loadConfig(TU2.NODE_APP_ID_CONFIG_OPTIONS, G)
    };
  };
  jU2.getRuntimeConfig = cm4;
}