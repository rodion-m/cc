vPA => {
  Object.defineProperty(vPA, "__esModule", {
    value: true
  });
  vPA.getRuntimeConfig = undefined;
  var gk9 = Th();
  var uk9 = gk9.__importDefault(T10());
  var l10 = MW();
  var kPA = d91();
  var SU1 = $4();
  var mk9 = zB();
  var dk9 = oY();
  var _PA = g4();
  var gh = IZ();
  var xPA = y7();
  var ck9 = tY();
  var lk9 = eG();
  var pk9 = yPA();
  var ik9 = V6();
  var nk9 = eY();
  var ak9 = V6();
  var sk9 = A => {
    ak9.emitWarningIfUnsupportedVersion(process.version);
    let B = nk9.resolveDefaultsModeConfig(A);
    let Q = () => B().then(ik9.loadConfigsForDefaultMode);
    let Z = pk9.getRuntimeConfig(A);
    l10.emitWarningIfUnsupportedVersion(process.version);
    let G = {
      profile: A?.profile,
      logger: Z.logger
    };
    return {
      ...Z,
      ...A,
      runtime: "node",
      defaultsMode: B,
      authSchemePreference: A?.authSchemePreference ?? gh.loadConfig(l10.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, G),
      bodyLengthChecker: A?.bodyLengthChecker ?? ck9.calculateBodyLength,
      defaultUserAgentProvider: A?.defaultUserAgentProvider ?? kPA.createDefaultUserAgentProvider({
        serviceId: Z.serviceId,
        clientVersion: uk9.default.version
      }),
      httpAuthSchemes: A?.httpAuthSchemes ?? [{
        schemeId: "aws.auth#sigv4",
        identityProvider: Y => Y.getIdentityProvider("aws.auth#sigv4") || (async I => await A.credentialDefaultProvider(I?.__config || {})()),
        signer: new l10.AwsSdkSigV4Signer()
      }, {
        schemeId: "smithy.api#noAuth",
        identityProvider: Y => Y.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
        signer: new mk9.NoAuthSigner()
      }],
      maxAttempts: A?.maxAttempts ?? gh.loadConfig(_PA.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
      region: A?.region ?? gh.loadConfig(SU1.NODE_REGION_CONFIG_OPTIONS, {
        ...SU1.NODE_REGION_CONFIG_FILE_OPTIONS,
        ...G
      }),
      requestHandler: xPA.NodeHttpHandler.create(A?.requestHandler ?? Q),
      retryMode: A?.retryMode ?? gh.loadConfig({
        ..._PA.NODE_RETRY_MODE_CONFIG_OPTIONS,
        default: async () => (await Q()).retryMode || lk9.DEFAULT_RETRY_MODE
      }, A),
      sha256: A?.sha256 ?? dk9.Hash.bind(null, "sha256"),
      streamCollector: A?.streamCollector ?? xPA.streamCollector,
      useDualstackEndpoint: A?.useDualstackEndpoint ?? gh.loadConfig(SU1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, G),
      useFipsEndpoint: A?.useFipsEndpoint ?? gh.loadConfig(SU1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, G),
      userAgentAppId: A?.userAgentAppId ?? gh.loadConfig(kPA.NODE_APP_ID_CONFIG_OPTIONS, G)
    };
  };
  vPA.getRuntimeConfig = sk9;
}