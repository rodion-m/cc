jjA => {
  Object.defineProperty(jjA, "__esModule", {
    value: true
  });
  jjA.getRuntimeConfig = undefined;
  var Lv9 = Th();
  var Mv9 = Lv9.__importDefault(FMA());
  var b00 = MW();
  var Ov9 = BjA();
  var RjA = v10();
  var TjA = d91();
  var xU1 = $4();
  var Rv9 = zB();
  var Tv9 = oY();
  var PjA = g4();
  var mh = IZ();
  var SjA = y7();
  var Pv9 = tY();
  var Sv9 = eG();
  var jv9 = OjA();
  var yv9 = V6();
  var kv9 = eY();
  var _v9 = V6();
  var xv9 = A => {
    _v9.emitWarningIfUnsupportedVersion(process.version);
    let B = kv9.resolveDefaultsModeConfig(A);
    let Q = () => B().then(yv9.loadConfigsForDefaultMode);
    let Z = jv9.getRuntimeConfig(A);
    b00.emitWarningIfUnsupportedVersion(process.version);
    let G = {
      profile: A?.profile,
      logger: Z.logger,
      signingName: "bedrock"
    };
    return {
      ...Z,
      ...A,
      runtime: "node",
      defaultsMode: B,
      authSchemePreference: A?.authSchemePreference ?? mh.loadConfig(b00.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, G),
      bodyLengthChecker: A?.bodyLengthChecker ?? Pv9.calculateBodyLength,
      credentialDefaultProvider: A?.credentialDefaultProvider ?? Ov9.defaultProvider,
      defaultUserAgentProvider: A?.defaultUserAgentProvider ?? TjA.createDefaultUserAgentProvider({
        serviceId: Z.serviceId,
        clientVersion: Mv9.default.version
      }),
      httpAuthSchemes: A?.httpAuthSchemes ?? [{
        schemeId: "aws.auth#sigv4",
        identityProvider: Y => Y.getIdentityProvider("aws.auth#sigv4"),
        signer: new b00.AwsSdkSigV4Signer()
      }, {
        schemeId: "smithy.api#httpBearerAuth",
        identityProvider: Y => Y.getIdentityProvider("smithy.api#httpBearerAuth") || (async I => {
          try {
            return await RjA.fromEnvSigningName({
              signingName: "bedrock"
            })();
          } catch (W) {
            return await RjA.nodeProvider(I)(I);
          }
        }),
        signer: new Rv9.HttpBearerAuthSigner()
      }],
      maxAttempts: A?.maxAttempts ?? mh.loadConfig(PjA.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
      region: A?.region ?? mh.loadConfig(xU1.NODE_REGION_CONFIG_OPTIONS, {
        ...xU1.NODE_REGION_CONFIG_FILE_OPTIONS,
        ...G
      }),
      requestHandler: SjA.NodeHttpHandler.create(A?.requestHandler ?? Q),
      retryMode: A?.retryMode ?? mh.loadConfig({
        ...PjA.NODE_RETRY_MODE_CONFIG_OPTIONS,
        default: async () => (await Q()).retryMode || Sv9.DEFAULT_RETRY_MODE
      }, A),
      sha256: A?.sha256 ?? Tv9.Hash.bind(null, "sha256"),
      streamCollector: A?.streamCollector ?? SjA.streamCollector,
      useDualstackEndpoint: A?.useDualstackEndpoint ?? mh.loadConfig(xU1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, G),
      useFipsEndpoint: A?.useFipsEndpoint ?? mh.loadConfig(xU1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, G),
      userAgentAppId: A?.userAgentAppId ?? mh.loadConfig(TjA.NODE_APP_ID_CONFIG_OPTIONS, G)
    };
  };
  jjA.getRuntimeConfig = xv9;
}