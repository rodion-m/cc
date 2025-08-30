(tO8, wX2) => {
  var {
    defineProperty: $L1,
    getOwnPropertyDescriptor: nS4,
    getOwnPropertyNames: aS4
  } = Object;
  var sS4 = Object.prototype.hasOwnProperty;
  var o4 = (A, B) => $L1(A, "name", {
    value: B,
    configurable: true
  });
  var rS4 = (A, B) => {
    for (var Q in B) {
      $L1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var oS4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of aS4(B)) {
        if (!sS4.call(A, G) && G !== Q) {
          $L1(A, G, {
            get: () => B[G],
            enumerable: !(Z = nS4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var tS4 = A => oS4($L1({}, "__esModule", {
    value: true
  }), A);
  var BX2 = {};
  rS4(BX2, {
    $Command: () => GX2.Command,
    AccessDeniedException: () => YX2,
    AuthorizationPendingException: () => IX2,
    CreateTokenCommand: () => EX2,
    CreateTokenRequestFilterSensitiveLog: () => WX2,
    CreateTokenResponseFilterSensitiveLog: () => JX2,
    ExpiredTokenException: () => XX2,
    InternalServerException: () => FX2,
    InvalidClientException: () => VX2,
    InvalidGrantException: () => KX2,
    InvalidRequestException: () => HX2,
    InvalidScopeException: () => zX2,
    SSOOIDC: () => $X2,
    SSOOIDCClient: () => ZX2,
    SSOOIDCServiceException: () => yz,
    SlowDownException: () => DX2,
    UnauthorizedClientException: () => CX2,
    UnsupportedGrantTypeException: () => UX2,
    __Client: () => QX2.Client
  });
  wX2.exports = tS4(BX2);
  var aJ2 = N51();
  var eS4 = L51();
  var Aj4 = M51();
  var sJ2 = Er();
  var Bj4 = $4();
  var Q30 = zB();
  var Qj4 = aY();
  var Zj4 = y6();
  var rJ2 = g4();
  var QX2 = K6();
  var oJ2 = o70();
  var Gj4 = o4(A => {
    return Object.assign(A, {
      useDualstackEndpoint: A.useDualstackEndpoint ?? false,
      useFipsEndpoint: A.useFipsEndpoint ?? false,
      defaultSigningName: "sso-oauth"
    });
  }, "resolveClientEndpointParameters");
  var Yj4 = {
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
  var Ij4 = nJ2();
  var tJ2 = k51();
  var eJ2 = pK();
  var AX2 = K6();
  var Wj4 = o4(A => {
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
  var Jj4 = o4(A => {
    return {
      httpAuthSchemes: A.httpAuthSchemes(),
      httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
      credentials: A.credentials()
    };
  }, "resolveHttpAuthRuntimeConfig");
  var Xj4 = o4((A, B) => {
    let Q = Object.assign(tJ2.getAwsRegionExtensionConfiguration(A), AX2.getDefaultExtensionConfiguration(A), eJ2.getHttpHandlerExtensionConfiguration(A), Wj4(A));
    B.forEach(Z => Z.configure(Q));
    return Object.assign(A, tJ2.resolveAwsRegionExtensionConfiguration(Q), AX2.resolveDefaultRuntimeConfig(Q), eJ2.resolveHttpHandlerRuntimeConfig(Q), Jj4(Q));
  }, "resolveRuntimeExtensions");
  var ZX2 = class extends QX2.Client {
    static {
      o4(this, "SSOOIDCClient");
    }
    config;
    constructor(...[A]) {
      let B = Ij4.getRuntimeConfig(A || {});
      super(B);
      this.initConfig = B;
      let Q = Gj4(B);
      let Z = sJ2.resolveUserAgentConfig(Q);
      let G = rJ2.resolveRetryConfig(Z);
      let Y = Bj4.resolveRegionConfig(G);
      let I = aJ2.resolveHostHeaderConfig(Y);
      let W = Zj4.resolveEndpointConfig(I);
      let J = oJ2.resolveHttpAuthSchemeConfig(W);
      let X = Xj4(J, A?.extensions || []);
      this.config = X;
      this.middlewareStack.use(sJ2.getUserAgentPlugin(this.config));
      this.middlewareStack.use(rJ2.getRetryPlugin(this.config));
      this.middlewareStack.use(Qj4.getContentLengthPlugin(this.config));
      this.middlewareStack.use(aJ2.getHostHeaderPlugin(this.config));
      this.middlewareStack.use(eS4.getLoggerPlugin(this.config));
      this.middlewareStack.use(Aj4.getRecursionDetectionPlugin(this.config));
      this.middlewareStack.use(Q30.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
        httpAuthSchemeParametersProvider: oJ2.defaultSSOOIDCHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: o4(async F => new Q30.DefaultIdentityProviderConfig({
          "aws.auth#sigv4": F.credentials
        }), "identityProviderConfigProvider")
      }));
      this.middlewareStack.use(Q30.getHttpSigningPlugin(this.config));
    }
    destroy() {
      super.destroy();
    }
  };
  var Fj4 = K6();
  var Vj4 = y6();
  var Kj4 = S7();
  var GX2 = K6();
  var Rr = K6();
  var Hj4 = K6();
  var yz = class A extends Hj4.ServiceException {
    static {
      o4(this, "SSOOIDCServiceException");
    }
    constructor(B) {
      super(B);
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var YX2 = class A extends yz {
    static {
      o4(this, "AccessDeniedException");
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
  var IX2 = class A extends yz {
    static {
      o4(this, "AuthorizationPendingException");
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
  var WX2 = o4(A => ({
    ...A,
    ...(A.clientSecret && {
      clientSecret: Rr.SENSITIVE_STRING
    }),
    ...(A.refreshToken && {
      refreshToken: Rr.SENSITIVE_STRING
    }),
    ...(A.codeVerifier && {
      codeVerifier: Rr.SENSITIVE_STRING
    })
  }), "CreateTokenRequestFilterSensitiveLog");
  var JX2 = o4(A => ({
    ...A,
    ...(A.accessToken && {
      accessToken: Rr.SENSITIVE_STRING
    }),
    ...(A.refreshToken && {
      refreshToken: Rr.SENSITIVE_STRING
    }),
    ...(A.idToken && {
      idToken: Rr.SENSITIVE_STRING
    })
  }), "CreateTokenResponseFilterSensitiveLog");
  var XX2 = class A extends yz {
    static {
      o4(this, "ExpiredTokenException");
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
  var FX2 = class A extends yz {
    static {
      o4(this, "InternalServerException");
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
  var VX2 = class A extends yz {
    static {
      o4(this, "InvalidClientException");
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
  var KX2 = class A extends yz {
    static {
      o4(this, "InvalidGrantException");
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
  var HX2 = class A extends yz {
    static {
      o4(this, "InvalidRequestException");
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
  var zX2 = class A extends yz {
    static {
      o4(this, "InvalidScopeException");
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
  var DX2 = class A extends yz {
    static {
      o4(this, "SlowDownException");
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
  var CX2 = class A extends yz {
    static {
      o4(this, "UnauthorizedClientException");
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
  var UX2 = class A extends yz {
    static {
      o4(this, "UnsupportedGrantTypeException");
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
  var Z30 = kW();
  var zj4 = zB();
  var OB = K6();
  var Dj4 = o4(async (A, B) => {
    let Q = zj4.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/token");
    let G;
    G = JSON.stringify(OB.take(A, {
      clientId: [],
      clientSecret: [],
      code: [],
      codeVerifier: [],
      deviceCode: [],
      grantType: [],
      redirectUri: [],
      refreshToken: [],
      scope: o4(Y => OB._json(Y), "scope")
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_CreateTokenCommand");
  var Cj4 = o4(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return Uj4(A, B);
    }
    let Q = OB.map({
      $metadata: XU(A)
    });
    let Z = OB.expectNonNull(OB.expectObject(await Z30.parseJsonBody(A.body, B)), "body");
    let G = OB.take(Z, {
      accessToken: OB.expectString,
      expiresIn: OB.expectInt32,
      idToken: OB.expectString,
      refreshToken: OB.expectString,
      tokenType: OB.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_CreateTokenCommand");
  var Uj4 = o4(async (A, B) => {
    let Q = {
      ...A,
      body: await Z30.parseJsonErrorBody(A.body, B)
    };
    let Z = Z30.loadRestJsonErrorCode(A, Q.body);
    switch (Z) {
      case "AccessDeniedException":
      case "com.amazonaws.ssooidc#AccessDeniedException":
        throw await $j4(Q, B);
      case "AuthorizationPendingException":
      case "com.amazonaws.ssooidc#AuthorizationPendingException":
        throw await wj4(Q, B);
      case "ExpiredTokenException":
      case "com.amazonaws.ssooidc#ExpiredTokenException":
        throw await qj4(Q, B);
      case "InternalServerException":
      case "com.amazonaws.ssooidc#InternalServerException":
        throw await Nj4(Q, B);
      case "InvalidClientException":
      case "com.amazonaws.ssooidc#InvalidClientException":
        throw await Lj4(Q, B);
      case "InvalidGrantException":
      case "com.amazonaws.ssooidc#InvalidGrantException":
        throw await Mj4(Q, B);
      case "InvalidRequestException":
      case "com.amazonaws.ssooidc#InvalidRequestException":
        throw await Oj4(Q, B);
      case "InvalidScopeException":
      case "com.amazonaws.ssooidc#InvalidScopeException":
        throw await Rj4(Q, B);
      case "SlowDownException":
      case "com.amazonaws.ssooidc#SlowDownException":
        throw await Tj4(Q, B);
      case "UnauthorizedClientException":
      case "com.amazonaws.ssooidc#UnauthorizedClientException":
        throw await Pj4(Q, B);
      case "UnsupportedGrantTypeException":
      case "com.amazonaws.ssooidc#UnsupportedGrantTypeException":
        throw await Sj4(Q, B);
      default:
        let G = Q.body;
        return Ej4({
          output: A,
          parsedBody: G,
          errorCode: Z
        });
    }
  }, "de_CommandError");
  var Ej4 = OB.withBaseException(yz);
  var $j4 = o4(async (A, B) => {
    let Q = OB.map({});
    let Z = A.body;
    let G = OB.take(Z, {
      error: OB.expectString,
      error_description: OB.expectString
    });
    Object.assign(Q, G);
    let Y = new YX2({
      $metadata: XU(A),
      ...Q
    });
    return OB.decorateServiceException(Y, A.body);
  }, "de_AccessDeniedExceptionRes");
  var wj4 = o4(async (A, B) => {
    let Q = OB.map({});
    let Z = A.body;
    let G = OB.take(Z, {
      error: OB.expectString,
      error_description: OB.expectString
    });
    Object.assign(Q, G);
    let Y = new IX2({
      $metadata: XU(A),
      ...Q
    });
    return OB.decorateServiceException(Y, A.body);
  }, "de_AuthorizationPendingExceptionRes");
  var qj4 = o4(async (A, B) => {
    let Q = OB.map({});
    let Z = A.body;
    let G = OB.take(Z, {
      error: OB.expectString,
      error_description: OB.expectString
    });
    Object.assign(Q, G);
    let Y = new XX2({
      $metadata: XU(A),
      ...Q
    });
    return OB.decorateServiceException(Y, A.body);
  }, "de_ExpiredTokenExceptionRes");
  var Nj4 = o4(async (A, B) => {
    let Q = OB.map({});
    let Z = A.body;
    let G = OB.take(Z, {
      error: OB.expectString,
      error_description: OB.expectString
    });
    Object.assign(Q, G);
    let Y = new FX2({
      $metadata: XU(A),
      ...Q
    });
    return OB.decorateServiceException(Y, A.body);
  }, "de_InternalServerExceptionRes");
  var Lj4 = o4(async (A, B) => {
    let Q = OB.map({});
    let Z = A.body;
    let G = OB.take(Z, {
      error: OB.expectString,
      error_description: OB.expectString
    });
    Object.assign(Q, G);
    let Y = new VX2({
      $metadata: XU(A),
      ...Q
    });
    return OB.decorateServiceException(Y, A.body);
  }, "de_InvalidClientExceptionRes");
  var Mj4 = o4(async (A, B) => {
    let Q = OB.map({});
    let Z = A.body;
    let G = OB.take(Z, {
      error: OB.expectString,
      error_description: OB.expectString
    });
    Object.assign(Q, G);
    let Y = new KX2({
      $metadata: XU(A),
      ...Q
    });
    return OB.decorateServiceException(Y, A.body);
  }, "de_InvalidGrantExceptionRes");
  var Oj4 = o4(async (A, B) => {
    let Q = OB.map({});
    let Z = A.body;
    let G = OB.take(Z, {
      error: OB.expectString,
      error_description: OB.expectString
    });
    Object.assign(Q, G);
    let Y = new HX2({
      $metadata: XU(A),
      ...Q
    });
    return OB.decorateServiceException(Y, A.body);
  }, "de_InvalidRequestExceptionRes");
  var Rj4 = o4(async (A, B) => {
    let Q = OB.map({});
    let Z = A.body;
    let G = OB.take(Z, {
      error: OB.expectString,
      error_description: OB.expectString
    });
    Object.assign(Q, G);
    let Y = new zX2({
      $metadata: XU(A),
      ...Q
    });
    return OB.decorateServiceException(Y, A.body);
  }, "de_InvalidScopeExceptionRes");
  var Tj4 = o4(async (A, B) => {
    let Q = OB.map({});
    let Z = A.body;
    let G = OB.take(Z, {
      error: OB.expectString,
      error_description: OB.expectString
    });
    Object.assign(Q, G);
    let Y = new DX2({
      $metadata: XU(A),
      ...Q
    });
    return OB.decorateServiceException(Y, A.body);
  }, "de_SlowDownExceptionRes");
  var Pj4 = o4(async (A, B) => {
    let Q = OB.map({});
    let Z = A.body;
    let G = OB.take(Z, {
      error: OB.expectString,
      error_description: OB.expectString
    });
    Object.assign(Q, G);
    let Y = new CX2({
      $metadata: XU(A),
      ...Q
    });
    return OB.decorateServiceException(Y, A.body);
  }, "de_UnauthorizedClientExceptionRes");
  var Sj4 = o4(async (A, B) => {
    let Q = OB.map({});
    let Z = A.body;
    let G = OB.take(Z, {
      error: OB.expectString,
      error_description: OB.expectString
    });
    Object.assign(Q, G);
    let Y = new UX2({
      $metadata: XU(A),
      ...Q
    });
    return OB.decorateServiceException(Y, A.body);
  }, "de_UnsupportedGrantTypeExceptionRes");
  var XU = o4(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var EX2 = class extends GX2.Command.classBuilder().ep(Yj4).m(function (A, B, Q, Z) {
    return [Kj4.getSerdePlugin(Q, this.serialize, this.deserialize), Vj4.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSSSOOIDCService", "CreateToken", {}).n("SSOOIDCClient", "CreateTokenCommand").f(WX2, JX2).ser(Dj4).de(Cj4).build() {
    static {
      o4(this, "CreateTokenCommand");
    }
  };
  var jj4 = {
    CreateTokenCommand: EX2
  };
  var $X2 = class extends ZX2 {
    static {
      o4(this, "SSOOIDC");
    }
  };
  Fj4.createAggregatedClient(jj4, $X2);
}