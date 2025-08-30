(WE8, XlA) => {
  var {
    defineProperty: q$1,
    getOwnPropertyDescriptor: Y04,
    getOwnPropertyNames: I04
  } = Object;
  var W04 = Object.prototype.hasOwnProperty;
  var a4 = (A, B) => q$1(A, "name", {
    value: B,
    configurable: true
  });
  var J04 = (A, B) => {
    for (var Q in B) {
      q$1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var X04 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of I04(B)) {
        if (!W04.call(A, G) && G !== Q) {
          q$1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Y04(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var F04 = A => X04(q$1({}, "__esModule", {
    value: true
  }), A);
  var lcA = {};
  J04(lcA, {
    $Command: () => ncA.Command,
    AccessDeniedException: () => acA,
    AuthorizationPendingException: () => scA,
    CreateTokenCommand: () => WlA,
    CreateTokenRequestFilterSensitiveLog: () => rcA,
    CreateTokenResponseFilterSensitiveLog: () => ocA,
    ExpiredTokenException: () => tcA,
    InternalServerException: () => ecA,
    InvalidClientException: () => AlA,
    InvalidGrantException: () => BlA,
    InvalidRequestException: () => QlA,
    InvalidScopeException: () => ZlA,
    SSOOIDC: () => JlA,
    SSOOIDCClient: () => icA,
    SSOOIDCServiceException: () => Cz,
    SlowDownException: () => GlA,
    UnauthorizedClientException: () => YlA,
    UnsupportedGrantTypeException: () => IlA,
    __Client: () => pcA.Client
  });
  XlA.exports = F04(lcA);
  var fcA = X41();
  var V04 = F41();
  var K04 = V41();
  var hcA = tn();
  var H04 = $4();
  var HB0 = zB();
  var z04 = aY();
  var D04 = y6();
  var gcA = g4();
  var pcA = qG();
  var ucA = ZB0();
  var C04 = a4(A => {
    return Object.assign(A, {
      useDualstackEndpoint: A.useDualstackEndpoint ?? false,
      useFipsEndpoint: A.useFipsEndpoint ?? false,
      defaultSigningName: "sso-oauth"
    });
  }, "resolveClientEndpointParameters");
  var U04 = {
    UseFIPS: {
      type: "builtInParams",
      name: "useFipsEndpoint"
    },
    Endpoint: {
      type: "builtInParams",
      name: "endpoint"
    },
    Region: {
      type: "builtInParams",
      name: "region"
    },
    UseDualStack: {
      type: "builtInParams",
      name: "useDualstackEndpoint"
    }
  };
  var E04 = ycA();
  var mcA = R41();
  var dcA = w$1();
  var ccA = qG();
  var $04 = a4(A => {
    let {
      httpAuthSchemes: B,
      httpAuthSchemeProvider: Q,
      credentials: Z
    } = A;
    return {
      setHttpAuthScheme(G) {
        let Y = B.findIndex(I => I.schemeId === G.schemeId);
        if (Y === -1) {
          B.push(G);
        } else {
          B.splice(Y, 1, G);
        }
      },
      httpAuthSchemes() {
        return B;
      },
      setHttpAuthSchemeProvider(G) {
        Q = G;
      },
      httpAuthSchemeProvider() {
        return Q;
      },
      setCredentials(G) {
        Z = G;
      },
      credentials() {
        return Z;
      }
    };
  }, "getHttpAuthExtensionConfiguration");
  var w04 = a4(A => {
    return {
      httpAuthSchemes: A.httpAuthSchemes(),
      httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
      credentials: A.credentials()
    };
  }, "resolveHttpAuthRuntimeConfig");
  var q04 = a4((A, B) => {
    let Q = Object.assign(mcA.getAwsRegionExtensionConfiguration(A), ccA.getDefaultExtensionConfiguration(A), dcA.getHttpHandlerExtensionConfiguration(A), $04(A));
    B.forEach(Z => Z.configure(Q));
    return Object.assign(A, mcA.resolveAwsRegionExtensionConfiguration(Q), ccA.resolveDefaultRuntimeConfig(Q), dcA.resolveHttpHandlerRuntimeConfig(Q), w04(Q));
  }, "resolveRuntimeExtensions");
  var icA = class extends pcA.Client {
    static {
      a4(this, "SSOOIDCClient");
    }
    config;
    constructor(...[A]) {
      let B = E04.getRuntimeConfig(A || {});
      super(B);
      this.initConfig = B;
      let Q = C04(B);
      let Z = hcA.resolveUserAgentConfig(Q);
      let G = gcA.resolveRetryConfig(Z);
      let Y = H04.resolveRegionConfig(G);
      let I = fcA.resolveHostHeaderConfig(Y);
      let W = D04.resolveEndpointConfig(I);
      let J = ucA.resolveHttpAuthSchemeConfig(W);
      let X = q04(J, A?.extensions || []);
      this.config = X;
      this.middlewareStack.use(hcA.getUserAgentPlugin(this.config));
      this.middlewareStack.use(gcA.getRetryPlugin(this.config));
      this.middlewareStack.use(z04.getContentLengthPlugin(this.config));
      this.middlewareStack.use(fcA.getHostHeaderPlugin(this.config));
      this.middlewareStack.use(V04.getLoggerPlugin(this.config));
      this.middlewareStack.use(K04.getRecursionDetectionPlugin(this.config));
      this.middlewareStack.use(HB0.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
        httpAuthSchemeParametersProvider: ucA.defaultSSOOIDCHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: a4(async F => new HB0.DefaultIdentityProviderConfig({
          "aws.auth#sigv4": F.credentials
        }), "identityProviderConfigProvider")
      }));
      this.middlewareStack.use(HB0.getHttpSigningPlugin(this.config));
    }
    destroy() {
      super.destroy();
    }
  };
  var N04 = qG();
  var L04 = y6();
  var M04 = S7();
  var ncA = qG();
  var Ca = qG();
  var O04 = qG();
  var Cz = class A extends O04.ServiceException {
    static {
      a4(this, "SSOOIDCServiceException");
    }
    constructor(B) {
      super(B);
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var acA = class A extends Cz {
    static {
      a4(this, "AccessDeniedException");
    }
    name = "AccessDeniedException";
    $fault = "client";
    error;
    error_description;
    constructor(B) {
      super({
        name: "AccessDeniedException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
      this.error = B.error;
      this.error_description = B.error_description;
    }
  };
  var scA = class A extends Cz {
    static {
      a4(this, "AuthorizationPendingException");
    }
    name = "AuthorizationPendingException";
    $fault = "client";
    error;
    error_description;
    constructor(B) {
      super({
        name: "AuthorizationPendingException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
      this.error = B.error;
      this.error_description = B.error_description;
    }
  };
  var rcA = a4(A => ({
    ...A,
    ...(A.clientSecret && {
      clientSecret: Ca.SENSITIVE_STRING
    }),
    ...(A.refreshToken && {
      refreshToken: Ca.SENSITIVE_STRING
    }),
    ...(A.codeVerifier && {
      codeVerifier: Ca.SENSITIVE_STRING
    })
  }), "CreateTokenRequestFilterSensitiveLog");
  var ocA = a4(A => ({
    ...A,
    ...(A.accessToken && {
      accessToken: Ca.SENSITIVE_STRING
    }),
    ...(A.refreshToken && {
      refreshToken: Ca.SENSITIVE_STRING
    }),
    ...(A.idToken && {
      idToken: Ca.SENSITIVE_STRING
    })
  }), "CreateTokenResponseFilterSensitiveLog");
  var tcA = class A extends Cz {
    static {
      a4(this, "ExpiredTokenException");
    }
    name = "ExpiredTokenException";
    $fault = "client";
    error;
    error_description;
    constructor(B) {
      super({
        name: "ExpiredTokenException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
      this.error = B.error;
      this.error_description = B.error_description;
    }
  };
  var ecA = class A extends Cz {
    static {
      a4(this, "InternalServerException");
    }
    name = "InternalServerException";
    $fault = "server";
    error;
    error_description;
    constructor(B) {
      super({
        name: "InternalServerException",
        $fault: "server",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
      this.error = B.error;
      this.error_description = B.error_description;
    }
  };
  var AlA = class A extends Cz {
    static {
      a4(this, "InvalidClientException");
    }
    name = "InvalidClientException";
    $fault = "client";
    error;
    error_description;
    constructor(B) {
      super({
        name: "InvalidClientException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
      this.error = B.error;
      this.error_description = B.error_description;
    }
  };
  var BlA = class A extends Cz {
    static {
      a4(this, "InvalidGrantException");
    }
    name = "InvalidGrantException";
    $fault = "client";
    error;
    error_description;
    constructor(B) {
      super({
        name: "InvalidGrantException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
      this.error = B.error;
      this.error_description = B.error_description;
    }
  };
  var QlA = class A extends Cz {
    static {
      a4(this, "InvalidRequestException");
    }
    name = "InvalidRequestException";
    $fault = "client";
    error;
    error_description;
    constructor(B) {
      super({
        name: "InvalidRequestException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
      this.error = B.error;
      this.error_description = B.error_description;
    }
  };
  var ZlA = class A extends Cz {
    static {
      a4(this, "InvalidScopeException");
    }
    name = "InvalidScopeException";
    $fault = "client";
    error;
    error_description;
    constructor(B) {
      super({
        name: "InvalidScopeException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
      this.error = B.error;
      this.error_description = B.error_description;
    }
  };
  var GlA = class A extends Cz {
    static {
      a4(this, "SlowDownException");
    }
    name = "SlowDownException";
    $fault = "client";
    error;
    error_description;
    constructor(B) {
      super({
        name: "SlowDownException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
      this.error = B.error;
      this.error_description = B.error_description;
    }
  };
  var YlA = class A extends Cz {
    static {
      a4(this, "UnauthorizedClientException");
    }
    name = "UnauthorizedClientException";
    $fault = "client";
    error;
    error_description;
    constructor(B) {
      super({
        name: "UnauthorizedClientException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
      this.error = B.error;
      this.error_description = B.error_description;
    }
  };
  var IlA = class A extends Cz {
    static {
      a4(this, "UnsupportedGrantTypeException");
    }
    name = "UnsupportedGrantTypeException";
    $fault = "client";
    error;
    error_description;
    constructor(B) {
      super({
        name: "UnsupportedGrantTypeException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
      this.error = B.error;
      this.error_description = B.error_description;
    }
  };
  var zB0 = OW();
  var R04 = zB();
  var LB = qG();
  var T04 = a4(async (A, B) => {
    let Q = R04.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/token");
    let G;
    G = JSON.stringify(LB.take(A, {
      clientId: [],
      clientSecret: [],
      code: [],
      codeVerifier: [],
      deviceCode: [],
      grantType: [],
      redirectUri: [],
      refreshToken: [],
      scope: a4(Y => LB._json(Y), "scope")
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_CreateTokenCommand");
  var P04 = a4(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return S04(A, B);
    }
    let Q = LB.map({
      $metadata: xC(A)
    });
    let Z = LB.expectNonNull(LB.expectObject(await zB0.parseJsonBody(A.body, B)), "body");
    let G = LB.take(Z, {
      accessToken: LB.expectString,
      expiresIn: LB.expectInt32,
      idToken: LB.expectString,
      refreshToken: LB.expectString,
      tokenType: LB.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_CreateTokenCommand");
  var S04 = a4(async (A, B) => {
    let Q = {
      ...A,
      body: await zB0.parseJsonErrorBody(A.body, B)
    };
    let Z = zB0.loadRestJsonErrorCode(A, Q.body);
    switch (Z) {
      case "AccessDeniedException":
      case "com.amazonaws.ssooidc#AccessDeniedException":
        throw await y04(Q, B);
      case "AuthorizationPendingException":
      case "com.amazonaws.ssooidc#AuthorizationPendingException":
        throw await k04(Q, B);
      case "ExpiredTokenException":
      case "com.amazonaws.ssooidc#ExpiredTokenException":
        throw await _04(Q, B);
      case "InternalServerException":
      case "com.amazonaws.ssooidc#InternalServerException":
        throw await x04(Q, B);
      case "InvalidClientException":
      case "com.amazonaws.ssooidc#InvalidClientException":
        throw await v04(Q, B);
      case "InvalidGrantException":
      case "com.amazonaws.ssooidc#InvalidGrantException":
        throw await b04(Q, B);
      case "InvalidRequestException":
      case "com.amazonaws.ssooidc#InvalidRequestException":
        throw await f04(Q, B);
      case "InvalidScopeException":
      case "com.amazonaws.ssooidc#InvalidScopeException":
        throw await h04(Q, B);
      case "SlowDownException":
      case "com.amazonaws.ssooidc#SlowDownException":
        throw await g04(Q, B);
      case "UnauthorizedClientException":
      case "com.amazonaws.ssooidc#UnauthorizedClientException":
        throw await u04(Q, B);
      case "UnsupportedGrantTypeException":
      case "com.amazonaws.ssooidc#UnsupportedGrantTypeException":
        throw await m04(Q, B);
      default:
        let G = Q.body;
        return j04({
          output: A,
          parsedBody: G,
          errorCode: Z
        });
    }
  }, "de_CommandError");
  var j04 = LB.withBaseException(Cz);
  var y04 = a4(async (A, B) => {
    let Q = LB.map({});
    let Z = A.body;
    let G = LB.take(Z, {
      error: LB.expectString,
      error_description: LB.expectString
    });
    Object.assign(Q, G);
    let Y = new acA({
      $metadata: xC(A),
      ...Q
    });
    return LB.decorateServiceException(Y, A.body);
  }, "de_AccessDeniedExceptionRes");
  var k04 = a4(async (A, B) => {
    let Q = LB.map({});
    let Z = A.body;
    let G = LB.take(Z, {
      error: LB.expectString,
      error_description: LB.expectString
    });
    Object.assign(Q, G);
    let Y = new scA({
      $metadata: xC(A),
      ...Q
    });
    return LB.decorateServiceException(Y, A.body);
  }, "de_AuthorizationPendingExceptionRes");
  var _04 = a4(async (A, B) => {
    let Q = LB.map({});
    let Z = A.body;
    let G = LB.take(Z, {
      error: LB.expectString,
      error_description: LB.expectString
    });
    Object.assign(Q, G);
    let Y = new tcA({
      $metadata: xC(A),
      ...Q
    });
    return LB.decorateServiceException(Y, A.body);
  }, "de_ExpiredTokenExceptionRes");
  var x04 = a4(async (A, B) => {
    let Q = LB.map({});
    let Z = A.body;
    let G = LB.take(Z, {
      error: LB.expectString,
      error_description: LB.expectString
    });
    Object.assign(Q, G);
    let Y = new ecA({
      $metadata: xC(A),
      ...Q
    });
    return LB.decorateServiceException(Y, A.body);
  }, "de_InternalServerExceptionRes");
  var v04 = a4(async (A, B) => {
    let Q = LB.map({});
    let Z = A.body;
    let G = LB.take(Z, {
      error: LB.expectString,
      error_description: LB.expectString
    });
    Object.assign(Q, G);
    let Y = new AlA({
      $metadata: xC(A),
      ...Q
    });
    return LB.decorateServiceException(Y, A.body);
  }, "de_InvalidClientExceptionRes");
  var b04 = a4(async (A, B) => {
    let Q = LB.map({});
    let Z = A.body;
    let G = LB.take(Z, {
      error: LB.expectString,
      error_description: LB.expectString
    });
    Object.assign(Q, G);
    let Y = new BlA({
      $metadata: xC(A),
      ...Q
    });
    return LB.decorateServiceException(Y, A.body);
  }, "de_InvalidGrantExceptionRes");
  var f04 = a4(async (A, B) => {
    let Q = LB.map({});
    let Z = A.body;
    let G = LB.take(Z, {
      error: LB.expectString,
      error_description: LB.expectString
    });
    Object.assign(Q, G);
    let Y = new QlA({
      $metadata: xC(A),
      ...Q
    });
    return LB.decorateServiceException(Y, A.body);
  }, "de_InvalidRequestExceptionRes");
  var h04 = a4(async (A, B) => {
    let Q = LB.map({});
    let Z = A.body;
    let G = LB.take(Z, {
      error: LB.expectString,
      error_description: LB.expectString
    });
    Object.assign(Q, G);
    let Y = new ZlA({
      $metadata: xC(A),
      ...Q
    });
    return LB.decorateServiceException(Y, A.body);
  }, "de_InvalidScopeExceptionRes");
  var g04 = a4(async (A, B) => {
    let Q = LB.map({});
    let Z = A.body;
    let G = LB.take(Z, {
      error: LB.expectString,
      error_description: LB.expectString
    });
    Object.assign(Q, G);
    let Y = new GlA({
      $metadata: xC(A),
      ...Q
    });
    return LB.decorateServiceException(Y, A.body);
  }, "de_SlowDownExceptionRes");
  var u04 = a4(async (A, B) => {
    let Q = LB.map({});
    let Z = A.body;
    let G = LB.take(Z, {
      error: LB.expectString,
      error_description: LB.expectString
    });
    Object.assign(Q, G);
    let Y = new YlA({
      $metadata: xC(A),
      ...Q
    });
    return LB.decorateServiceException(Y, A.body);
  }, "de_UnauthorizedClientExceptionRes");
  var m04 = a4(async (A, B) => {
    let Q = LB.map({});
    let Z = A.body;
    let G = LB.take(Z, {
      error: LB.expectString,
      error_description: LB.expectString
    });
    Object.assign(Q, G);
    let Y = new IlA({
      $metadata: xC(A),
      ...Q
    });
    return LB.decorateServiceException(Y, A.body);
  }, "de_UnsupportedGrantTypeExceptionRes");
  var xC = a4(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var WlA = class extends ncA.Command.classBuilder().ep(U04).m(function (A, B, Q, Z) {
    return [M04.getSerdePlugin(Q, this.serialize, this.deserialize), L04.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSSSOOIDCService", "CreateToken", {}).n("SSOOIDCClient", "CreateTokenCommand").f(rcA, ocA).ser(T04).de(P04).build() {
    static {
      a4(this, "CreateTokenCommand");
    }
  };
  var d04 = {
    CreateTokenCommand: WlA
  };
  var JlA = class extends icA {
    static {
      a4(this, "SSOOIDC");
    }
  };
  N04.createAggregatedClient(d04, JlA);
}