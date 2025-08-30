(bL8, f62) => {
  var {
    defineProperty: HN1,
    getOwnPropertyDescriptor: wC4,
    getOwnPropertyNames: qC4
  } = Object;
  var NC4 = Object.prototype.hasOwnProperty;
  var r4 = (A, B) => HN1(A, "name", {
    value: B,
    configurable: true
  });
  var LC4 = (A, B) => {
    for (var Q in B) {
      HN1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var MC4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of qC4(B)) {
        if (!NC4.call(A, G) && G !== Q) {
          HN1(A, G, {
            get: () => B[G],
            enumerable: !(Z = wC4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var OC4 = A => MC4(HN1({}, "__esModule", {
    value: true
  }), A);
  var E62 = {};
  LC4(E62, {
    $Command: () => q62.Command,
    AccessDeniedException: () => N62,
    AuthorizationPendingException: () => L62,
    CreateTokenCommand: () => v62,
    CreateTokenRequestFilterSensitiveLog: () => M62,
    CreateTokenResponseFilterSensitiveLog: () => O62,
    ExpiredTokenException: () => R62,
    InternalServerException: () => T62,
    InvalidClientException: () => P62,
    InvalidGrantException: () => S62,
    InvalidRequestException: () => j62,
    InvalidScopeException: () => y62,
    SSOOIDC: () => b62,
    SSOOIDCClient: () => w62,
    SSOOIDCServiceException: () => Tz,
    SlowDownException: () => k62,
    UnauthorizedClientException: () => _62,
    UnsupportedGrantTypeException: () => x62,
    __Client: () => $62.Client
  });
  f62.exports = OC4(E62);
  var V62 = e61();
  var RC4 = A51();
  var TC4 = B51();
  var K62 = vs();
  var PC4 = $4();
  var Z50 = zB();
  var SC4 = aY();
  var jC4 = y6();
  var H62 = g4();
  var $62 = u4();
  var z62 = t60();
  var yC4 = r4(A => {
    return Object.assign(A, {
      useDualstackEndpoint: A.useDualstackEndpoint ?? false,
      useFipsEndpoint: A.useFipsEndpoint ?? false,
      defaultSigningName: "sso-oauth"
    });
  }, "resolveClientEndpointParameters");
  var kC4 = {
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
  var _C4 = F62();
  var D62 = F51();
  var C62 = BV();
  var U62 = u4();
  var xC4 = r4(A => {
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
  var vC4 = r4(A => {
    return {
      httpAuthSchemes: A.httpAuthSchemes(),
      httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
      credentials: A.credentials()
    };
  }, "resolveHttpAuthRuntimeConfig");
  var bC4 = r4((A, B) => {
    let Q = Object.assign(D62.getAwsRegionExtensionConfiguration(A), U62.getDefaultExtensionConfiguration(A), C62.getHttpHandlerExtensionConfiguration(A), xC4(A));
    B.forEach(Z => Z.configure(Q));
    return Object.assign(A, D62.resolveAwsRegionExtensionConfiguration(Q), U62.resolveDefaultRuntimeConfig(Q), C62.resolveHttpHandlerRuntimeConfig(Q), vC4(Q));
  }, "resolveRuntimeExtensions");
  var w62 = class extends $62.Client {
    static {
      r4(this, "SSOOIDCClient");
    }
    config;
    constructor(...[A]) {
      let B = _C4.getRuntimeConfig(A || {});
      super(B);
      this.initConfig = B;
      let Q = yC4(B);
      let Z = K62.resolveUserAgentConfig(Q);
      let G = H62.resolveRetryConfig(Z);
      let Y = PC4.resolveRegionConfig(G);
      let I = V62.resolveHostHeaderConfig(Y);
      let W = jC4.resolveEndpointConfig(I);
      let J = z62.resolveHttpAuthSchemeConfig(W);
      let X = bC4(J, A?.extensions || []);
      this.config = X;
      this.middlewareStack.use(K62.getUserAgentPlugin(this.config));
      this.middlewareStack.use(H62.getRetryPlugin(this.config));
      this.middlewareStack.use(SC4.getContentLengthPlugin(this.config));
      this.middlewareStack.use(V62.getHostHeaderPlugin(this.config));
      this.middlewareStack.use(RC4.getLoggerPlugin(this.config));
      this.middlewareStack.use(TC4.getRecursionDetectionPlugin(this.config));
      this.middlewareStack.use(Z50.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
        httpAuthSchemeParametersProvider: z62.defaultSSOOIDCHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: r4(async F => new Z50.DefaultIdentityProviderConfig({
          "aws.auth#sigv4": F.credentials
        }), "identityProviderConfigProvider")
      }));
      this.middlewareStack.use(Z50.getHttpSigningPlugin(this.config));
    }
    destroy() {
      super.destroy();
    }
  };
  var fC4 = u4();
  var hC4 = y6();
  var gC4 = S7();
  var q62 = u4();
  var ls = u4();
  var uC4 = u4();
  var Tz = class A extends uC4.ServiceException {
    static {
      r4(this, "SSOOIDCServiceException");
    }
    constructor(B) {
      super(B);
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var N62 = class A extends Tz {
    static {
      r4(this, "AccessDeniedException");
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
  var L62 = class A extends Tz {
    static {
      r4(this, "AuthorizationPendingException");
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
  var M62 = r4(A => ({
    ...A,
    ...(A.clientSecret && {
      clientSecret: ls.SENSITIVE_STRING
    }),
    ...(A.refreshToken && {
      refreshToken: ls.SENSITIVE_STRING
    }),
    ...(A.codeVerifier && {
      codeVerifier: ls.SENSITIVE_STRING
    })
  }), "CreateTokenRequestFilterSensitiveLog");
  var O62 = r4(A => ({
    ...A,
    ...(A.accessToken && {
      accessToken: ls.SENSITIVE_STRING
    }),
    ...(A.refreshToken && {
      refreshToken: ls.SENSITIVE_STRING
    }),
    ...(A.idToken && {
      idToken: ls.SENSITIVE_STRING
    })
  }), "CreateTokenResponseFilterSensitiveLog");
  var R62 = class A extends Tz {
    static {
      r4(this, "ExpiredTokenException");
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
  var T62 = class A extends Tz {
    static {
      r4(this, "InternalServerException");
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
  var P62 = class A extends Tz {
    static {
      r4(this, "InvalidClientException");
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
  var S62 = class A extends Tz {
    static {
      r4(this, "InvalidGrantException");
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
  var j62 = class A extends Tz {
    static {
      r4(this, "InvalidRequestException");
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
  var y62 = class A extends Tz {
    static {
      r4(this, "InvalidScopeException");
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
  var k62 = class A extends Tz {
    static {
      r4(this, "SlowDownException");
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
  var _62 = class A extends Tz {
    static {
      r4(this, "UnauthorizedClientException");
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
  var x62 = class A extends Tz {
    static {
      r4(this, "UnsupportedGrantTypeException");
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
  var G50 = SW();
  var mC4 = zB();
  var MB = u4();
  var dC4 = r4(async (A, B) => {
    let Q = mC4.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/token");
    let G;
    G = JSON.stringify(MB.take(A, {
      clientId: [],
      clientSecret: [],
      code: [],
      codeVerifier: [],
      deviceCode: [],
      grantType: [],
      redirectUri: [],
      refreshToken: [],
      scope: r4(Y => MB._json(Y), "scope")
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_CreateTokenCommand");
  var cC4 = r4(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return lC4(A, B);
    }
    let Q = MB.map({
      $metadata: eC(A)
    });
    let Z = MB.expectNonNull(MB.expectObject(await G50.parseJsonBody(A.body, B)), "body");
    let G = MB.take(Z, {
      accessToken: MB.expectString,
      expiresIn: MB.expectInt32,
      idToken: MB.expectString,
      refreshToken: MB.expectString,
      tokenType: MB.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_CreateTokenCommand");
  var lC4 = r4(async (A, B) => {
    let Q = {
      ...A,
      body: await G50.parseJsonErrorBody(A.body, B)
    };
    let Z = G50.loadRestJsonErrorCode(A, Q.body);
    switch (Z) {
      case "AccessDeniedException":
      case "com.amazonaws.ssooidc#AccessDeniedException":
        throw await iC4(Q, B);
      case "AuthorizationPendingException":
      case "com.amazonaws.ssooidc#AuthorizationPendingException":
        throw await nC4(Q, B);
      case "ExpiredTokenException":
      case "com.amazonaws.ssooidc#ExpiredTokenException":
        throw await aC4(Q, B);
      case "InternalServerException":
      case "com.amazonaws.ssooidc#InternalServerException":
        throw await sC4(Q, B);
      case "InvalidClientException":
      case "com.amazonaws.ssooidc#InvalidClientException":
        throw await rC4(Q, B);
      case "InvalidGrantException":
      case "com.amazonaws.ssooidc#InvalidGrantException":
        throw await oC4(Q, B);
      case "InvalidRequestException":
      case "com.amazonaws.ssooidc#InvalidRequestException":
        throw await tC4(Q, B);
      case "InvalidScopeException":
      case "com.amazonaws.ssooidc#InvalidScopeException":
        throw await eC4(Q, B);
      case "SlowDownException":
      case "com.amazonaws.ssooidc#SlowDownException":
        throw await AU4(Q, B);
      case "UnauthorizedClientException":
      case "com.amazonaws.ssooidc#UnauthorizedClientException":
        throw await BU4(Q, B);
      case "UnsupportedGrantTypeException":
      case "com.amazonaws.ssooidc#UnsupportedGrantTypeException":
        throw await QU4(Q, B);
      default:
        let G = Q.body;
        return pC4({
          output: A,
          parsedBody: G,
          errorCode: Z
        });
    }
  }, "de_CommandError");
  var pC4 = MB.withBaseException(Tz);
  var iC4 = r4(async (A, B) => {
    let Q = MB.map({});
    let Z = A.body;
    let G = MB.take(Z, {
      error: MB.expectString,
      error_description: MB.expectString
    });
    Object.assign(Q, G);
    let Y = new N62({
      $metadata: eC(A),
      ...Q
    });
    return MB.decorateServiceException(Y, A.body);
  }, "de_AccessDeniedExceptionRes");
  var nC4 = r4(async (A, B) => {
    let Q = MB.map({});
    let Z = A.body;
    let G = MB.take(Z, {
      error: MB.expectString,
      error_description: MB.expectString
    });
    Object.assign(Q, G);
    let Y = new L62({
      $metadata: eC(A),
      ...Q
    });
    return MB.decorateServiceException(Y, A.body);
  }, "de_AuthorizationPendingExceptionRes");
  var aC4 = r4(async (A, B) => {
    let Q = MB.map({});
    let Z = A.body;
    let G = MB.take(Z, {
      error: MB.expectString,
      error_description: MB.expectString
    });
    Object.assign(Q, G);
    let Y = new R62({
      $metadata: eC(A),
      ...Q
    });
    return MB.decorateServiceException(Y, A.body);
  }, "de_ExpiredTokenExceptionRes");
  var sC4 = r4(async (A, B) => {
    let Q = MB.map({});
    let Z = A.body;
    let G = MB.take(Z, {
      error: MB.expectString,
      error_description: MB.expectString
    });
    Object.assign(Q, G);
    let Y = new T62({
      $metadata: eC(A),
      ...Q
    });
    return MB.decorateServiceException(Y, A.body);
  }, "de_InternalServerExceptionRes");
  var rC4 = r4(async (A, B) => {
    let Q = MB.map({});
    let Z = A.body;
    let G = MB.take(Z, {
      error: MB.expectString,
      error_description: MB.expectString
    });
    Object.assign(Q, G);
    let Y = new P62({
      $metadata: eC(A),
      ...Q
    });
    return MB.decorateServiceException(Y, A.body);
  }, "de_InvalidClientExceptionRes");
  var oC4 = r4(async (A, B) => {
    let Q = MB.map({});
    let Z = A.body;
    let G = MB.take(Z, {
      error: MB.expectString,
      error_description: MB.expectString
    });
    Object.assign(Q, G);
    let Y = new S62({
      $metadata: eC(A),
      ...Q
    });
    return MB.decorateServiceException(Y, A.body);
  }, "de_InvalidGrantExceptionRes");
  var tC4 = r4(async (A, B) => {
    let Q = MB.map({});
    let Z = A.body;
    let G = MB.take(Z, {
      error: MB.expectString,
      error_description: MB.expectString
    });
    Object.assign(Q, G);
    let Y = new j62({
      $metadata: eC(A),
      ...Q
    });
    return MB.decorateServiceException(Y, A.body);
  }, "de_InvalidRequestExceptionRes");
  var eC4 = r4(async (A, B) => {
    let Q = MB.map({});
    let Z = A.body;
    let G = MB.take(Z, {
      error: MB.expectString,
      error_description: MB.expectString
    });
    Object.assign(Q, G);
    let Y = new y62({
      $metadata: eC(A),
      ...Q
    });
    return MB.decorateServiceException(Y, A.body);
  }, "de_InvalidScopeExceptionRes");
  var AU4 = r4(async (A, B) => {
    let Q = MB.map({});
    let Z = A.body;
    let G = MB.take(Z, {
      error: MB.expectString,
      error_description: MB.expectString
    });
    Object.assign(Q, G);
    let Y = new k62({
      $metadata: eC(A),
      ...Q
    });
    return MB.decorateServiceException(Y, A.body);
  }, "de_SlowDownExceptionRes");
  var BU4 = r4(async (A, B) => {
    let Q = MB.map({});
    let Z = A.body;
    let G = MB.take(Z, {
      error: MB.expectString,
      error_description: MB.expectString
    });
    Object.assign(Q, G);
    let Y = new _62({
      $metadata: eC(A),
      ...Q
    });
    return MB.decorateServiceException(Y, A.body);
  }, "de_UnauthorizedClientExceptionRes");
  var QU4 = r4(async (A, B) => {
    let Q = MB.map({});
    let Z = A.body;
    let G = MB.take(Z, {
      error: MB.expectString,
      error_description: MB.expectString
    });
    Object.assign(Q, G);
    let Y = new x62({
      $metadata: eC(A),
      ...Q
    });
    return MB.decorateServiceException(Y, A.body);
  }, "de_UnsupportedGrantTypeExceptionRes");
  var eC = r4(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var v62 = class extends q62.Command.classBuilder().ep(kC4).m(function (A, B, Q, Z) {
    return [gC4.getSerdePlugin(Q, this.serialize, this.deserialize), hC4.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSSSOOIDCService", "CreateToken", {}).n("SSOOIDCClient", "CreateTokenCommand").f(M62, O62).ser(dC4).de(cC4).build() {
    static {
      r4(this, "CreateTokenCommand");
    }
  };
  var ZU4 = {
    CreateTokenCommand: v62
  };
  var b62 = class extends w62 {
    static {
      r4(this, "SSOOIDC");
    }
  };
  fC4.createAggregatedClient(ZU4, b62);
}