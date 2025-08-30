MF2 => {
  Object.defineProperty(MF2, "__esModule", {
    value: true
  });
  MF2.getRuntimeConfig = undefined;
  var Ty4 = xg();
  var Py4 = Ty4.__importDefault(t70());
  var z30 = kW();
  var qF2 = j51();
  var LL1 = $4();
  var Sy4 = zB();
  var jy4 = oY();
  var NF2 = g4();
  var mg = IZ();
  var LF2 = y7();
  var yy4 = tY();
  var ky4 = eG();
  var _y4 = wF2();
  var xy4 = K6();
  var vy4 = eY();
  var by4 = K6();
  var fy4 = A => {
    by4.emitWarningIfUnsupportedVersion(process.version);
    let B = vy4.resolveDefaultsModeConfig(A);
    let Q = () => B().then(xy4.loadConfigsForDefaultMode);
    let Z = _y4.getRuntimeConfig(A);
    z30.emitWarningIfUnsupportedVersion(process.version);
    let G = {
      profile: A?.profile,
      logger: Z.logger
    };
    return {
      ...Z,
      ...A,
      runtime: "node",
      defaultsMode: B,
      authSchemePreference: A?.authSchemePreference ?? mg.loadConfig(z30.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, G),
      bodyLengthChecker: A?.bodyLengthChecker ?? yy4.calculateBodyLength,
      defaultUserAgentProvider: A?.defaultUserAgentProvider ?? qF2.createDefaultUserAgentProvider({
        serviceId: Z.serviceId,
        clientVersion: Py4.default.version
      }),
      httpAuthSchemes: A?.httpAuthSchemes ?? [{
        schemeId: "aws.auth#sigv4",
        identityProvider: Y => Y.getIdentityProvider("aws.auth#sigv4") || (async I => await A.credentialDefaultProvider(I?.__config || {})()),
        signer: new z30.AwsSdkSigV4Signer()
      }, {
        schemeId: "smithy.api#noAuth",
        identityProvider: Y => Y.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
        signer: new Sy4.NoAuthSigner()
      }],
      maxAttempts: A?.maxAttempts ?? mg.loadConfig(NF2.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
      region: A?.region ?? mg.loadConfig(LL1.NODE_REGION_CONFIG_OPTIONS, {
        ...LL1.NODE_REGION_CONFIG_FILE_OPTIONS,
        ...G
      }),
      requestHandler: LF2.NodeHttpHandler.create(A?.requestHandler ?? Q),
      retryMode: A?.retryMode ?? mg.loadConfig({
        ...NF2.NODE_RETRY_MODE_CONFIG_OPTIONS,
        default: async () => (await Q()).retryMode || ky4.DEFAULT_RETRY_MODE
      }, A),
      sha256: A?.sha256 ?? jy4.Hash.bind(null, "sha256"),
      streamCollector: A?.streamCollector ?? LF2.streamCollector,
      useDualstackEndpoint: A?.useDualstackEndpoint ?? mg.loadConfig(LL1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, G),
      useFipsEndpoint: A?.useFipsEndpoint ?? mg.loadConfig(LL1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, G),
      userAgentAppId: A?.userAgentAppId ?? mg.loadConfig(qF2.NODE_APP_ID_CONFIG_OPTIONS, G)
    };
  };
  MF2.getRuntimeConfig = fy4;
}