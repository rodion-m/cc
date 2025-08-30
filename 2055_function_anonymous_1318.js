(dP8, rw2) => {
  var {
    defineProperty: _M1,
    getOwnPropertyDescriptor: Vp4,
    getOwnPropertyNames: Kp4
  } = Object;
  var Hp4 = Object.prototype.hasOwnProperty;
  var t4 = (A, B) => _M1(A, "name", {
    value: B,
    configurable: true
  });
  var zp4 = (A, B) => {
    for (var Q in B) {
      _M1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Dp4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Kp4(B)) {
        if (!Hp4.call(A, G) && G !== Q) {
          _M1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Vp4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Cp4 = A => Dp4(_M1({}, "__esModule", {
    value: true
  }), A);
  var yw2 = {};
  zp4(yw2, {
    $Command: () => xw2.Command,
    AccessDeniedException: () => vw2,
    AuthorizationPendingException: () => bw2,
    CreateTokenCommand: () => aw2,
    CreateTokenRequestFilterSensitiveLog: () => fw2,
    CreateTokenResponseFilterSensitiveLog: () => hw2,
    ExpiredTokenException: () => gw2,
    InternalServerException: () => uw2,
    InvalidClientException: () => mw2,
    InvalidGrantException: () => dw2,
    InvalidRequestException: () => cw2,
    InvalidScopeException: () => lw2,
    SSOOIDC: () => sw2,
    SSOOIDCClient: () => _w2,
    SSOOIDCServiceException: () => hz,
    SlowDownException: () => pw2,
    UnauthorizedClientException: () => iw2,
    UnsupportedGrantTypeException: () => nw2,
    __Client: () => kw2.Client
  });
  rw2.exports = Cp4(yw2);
  var Mw2 = pL1();
  var Up4 = nL1();
  var Ep4 = rL1();
  var Ow2 = e51();
  var $p4 = $4();
  var ZY0 = zB();
  var wp4 = aY();
  var qp4 = y6();
  var Rw2 = g4();
  var kw2 = k5();
  var Tw2 = eG0();
  var Np4 = t4(A => {
    return Object.assign(A, {
      useDualstackEndpoint: A.useDualstackEndpoint ?? false,
      useFipsEndpoint: A.useFipsEndpoint ?? false,
      defaultSigningName: "sso-oauth"
    });
  }, "resolveClientEndpointParameters");
  var Lp4 = {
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
  var Mp4 = Lw2();
  var Pw2 = EM1();
  var Sw2 = bz();
  var jw2 = k5();
  var Op4 = t4(A => {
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
  var Rp4 = t4(A => {
    return {
      httpAuthSchemes: A.httpAuthSchemes(),
      httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
      credentials: A.credentials()
    };
  }, "resolveHttpAuthRuntimeConfig");
  var Tp4 = t4((A, B) => {
    let Q = Object.assign(Pw2.getAwsRegionExtensionConfiguration(A), jw2.getDefaultExtensionConfiguration(A), Sw2.getHttpHandlerExtensionConfiguration(A), Op4(A));
    B.forEach(Z => Z.configure(Q));
    return Object.assign(A, Pw2.resolveAwsRegionExtensionConfiguration(Q), jw2.resolveDefaultRuntimeConfig(Q), Sw2.resolveHttpHandlerRuntimeConfig(Q), Rp4(Q));
  }, "resolveRuntimeExtensions");
  var _w2 = class extends kw2.Client {
    static {
      t4(this, "SSOOIDCClient");
    }
    config;
    constructor(...[A]) {
      let B = Mp4.getRuntimeConfig(A || {});
      super(B);
      this.initConfig = B;
      let Q = Np4(B);
      let Z = Ow2.resolveUserAgentConfig(Q);
      let G = Rw2.resolveRetryConfig(Z);
      let Y = $p4.resolveRegionConfig(G);
      let I = Mw2.resolveHostHeaderConfig(Y);
      let W = qp4.resolveEndpointConfig(I);
      let J = Tw2.resolveHttpAuthSchemeConfig(W);
      let X = Tp4(J, A?.extensions || []);
      this.config = X;
      this.middlewareStack.use(Ow2.getUserAgentPlugin(this.config));
      this.middlewareStack.use(Rw2.getRetryPlugin(this.config));
      this.middlewareStack.use(wp4.getContentLengthPlugin(this.config));
      this.middlewareStack.use(Mw2.getHostHeaderPlugin(this.config));
      this.middlewareStack.use(Up4.getLoggerPlugin(this.config));
      this.middlewareStack.use(Ep4.getRecursionDetectionPlugin(this.config));
      this.middlewareStack.use(ZY0.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
        httpAuthSchemeParametersProvider: Tw2.defaultSSOOIDCHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: t4(async F => new ZY0.DefaultIdentityProviderConfig({
          "aws.auth#sigv4": F.credentials
        }), "identityProviderConfigProvider")
      }));
      this.middlewareStack.use(ZY0.getHttpSigningPlugin(this.config));
    }
    destroy() {
      super.destroy();
    }
  };
  var Pp4 = k5();
  var Sp4 = y6();
  var jp4 = S7();
  var xw2 = k5();
  var Io = k5();
  var yp4 = k5();
  var hz = class A extends yp4.ServiceException {
    static {
      t4(this, "SSOOIDCServiceException");
    }
    constructor(B) {
      super(B);
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var vw2 = class A extends hz {
    static {
      t4(this, "AccessDeniedException");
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
  var bw2 = class A extends hz {
    static {
      t4(this, "AuthorizationPendingException");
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
  var fw2 = t4(A => ({
    ...A,
    ...(A.clientSecret && {
      clientSecret: Io.SENSITIVE_STRING
    }),
    ...(A.refreshToken && {
      refreshToken: Io.SENSITIVE_STRING
    }),
    ...(A.codeVerifier && {
      codeVerifier: Io.SENSITIVE_STRING
    })
  }), "CreateTokenRequestFilterSensitiveLog");
  var hw2 = t4(A => ({
    ...A,
    ...(A.accessToken && {
      accessToken: Io.SENSITIVE_STRING
    }),
    ...(A.refreshToken && {
      refreshToken: Io.SENSITIVE_STRING
    }),
    ...(A.idToken && {
      idToken: Io.SENSITIVE_STRING
    })
  }), "CreateTokenResponseFilterSensitiveLog");
  var gw2 = class A extends hz {
    static {
      t4(this, "ExpiredTokenException");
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
  var uw2 = class A extends hz {
    static {
      t4(this, "InternalServerException");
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
  var mw2 = class A extends hz {
    static {
      t4(this, "InvalidClientException");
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
  var dw2 = class A extends hz {
    static {
      t4(this, "InvalidGrantException");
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
  var cw2 = class A extends hz {
    static {
      t4(this, "InvalidRequestException");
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
  var lw2 = class A extends hz {
    static {
      t4(this, "InvalidScopeException");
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
  var pw2 = class A extends hz {
    static {
      t4(this, "SlowDownException");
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
  var iw2 = class A extends hz {
    static {
      t4(this, "UnauthorizedClientException");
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
  var nw2 = class A extends hz {
    static {
      t4(this, "UnsupportedGrantTypeException");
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
  var GY0 = iK();
  var kp4 = zB();
  var RB = k5();
  var _p4 = t4(async (A, B) => {
    let Q = kp4.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/token");
    let G;
    G = JSON.stringify(RB.take(A, {
      clientId: [],
      clientSecret: [],
      code: [],
      codeVerifier: [],
      deviceCode: [],
      grantType: [],
      redirectUri: [],
      refreshToken: [],
      scope: t4(Y => RB._json(Y), "scope")
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_CreateTokenCommand");
  var xp4 = t4(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return vp4(A, B);
    }
    let Q = RB.map({
      $metadata: UU(A)
    });
    let Z = RB.expectNonNull(RB.expectObject(await GY0.parseJsonBody(A.body, B)), "body");
    let G = RB.take(Z, {
      accessToken: RB.expectString,
      expiresIn: RB.expectInt32,
      idToken: RB.expectString,
      refreshToken: RB.expectString,
      tokenType: RB.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_CreateTokenCommand");
  var vp4 = t4(async (A, B) => {
    let Q = {
      ...A,
      body: await GY0.parseJsonErrorBody(A.body, B)
    };
    let Z = GY0.loadRestJsonErrorCode(A, Q.body);
    switch (Z) {
      case "AccessDeniedException":
      case "com.amazonaws.ssooidc#AccessDeniedException":
        throw await fp4(Q, B);
      case "AuthorizationPendingException":
      case "com.amazonaws.ssooidc#AuthorizationPendingException":
        throw await hp4(Q, B);
      case "ExpiredTokenException":
      case "com.amazonaws.ssooidc#ExpiredTokenException":
        throw await gp4(Q, B);
      case "InternalServerException":
      case "com.amazonaws.ssooidc#InternalServerException":
        throw await up4(Q, B);
      case "InvalidClientException":
      case "com.amazonaws.ssooidc#InvalidClientException":
        throw await mp4(Q, B);
      case "InvalidGrantException":
      case "com.amazonaws.ssooidc#InvalidGrantException":
        throw await dp4(Q, B);
      case "InvalidRequestException":
      case "com.amazonaws.ssooidc#InvalidRequestException":
        throw await cp4(Q, B);
      case "InvalidScopeException":
      case "com.amazonaws.ssooidc#InvalidScopeException":
        throw await lp4(Q, B);
      case "SlowDownException":
      case "com.amazonaws.ssooidc#SlowDownException":
        throw await pp4(Q, B);
      case "UnauthorizedClientException":
      case "com.amazonaws.ssooidc#UnauthorizedClientException":
        throw await ip4(Q, B);
      case "UnsupportedGrantTypeException":
      case "com.amazonaws.ssooidc#UnsupportedGrantTypeException":
        throw await np4(Q, B);
      default:
        let G = Q.body;
        return bp4({
          output: A,
          parsedBody: G,
          errorCode: Z
        });
    }
  }, "de_CommandError");
  var bp4 = RB.withBaseException(hz);
  var fp4 = t4(async (A, B) => {
    let Q = RB.map({});
    let Z = A.body;
    let G = RB.take(Z, {
      error: RB.expectString,
      error_description: RB.expectString
    });
    Object.assign(Q, G);
    let Y = new vw2({
      $metadata: UU(A),
      ...Q
    });
    return RB.decorateServiceException(Y, A.body);
  }, "de_AccessDeniedExceptionRes");
  var hp4 = t4(async (A, B) => {
    let Q = RB.map({});
    let Z = A.body;
    let G = RB.take(Z, {
      error: RB.expectString,
      error_description: RB.expectString
    });
    Object.assign(Q, G);
    let Y = new bw2({
      $metadata: UU(A),
      ...Q
    });
    return RB.decorateServiceException(Y, A.body);
  }, "de_AuthorizationPendingExceptionRes");
  var gp4 = t4(async (A, B) => {
    let Q = RB.map({});
    let Z = A.body;
    let G = RB.take(Z, {
      error: RB.expectString,
      error_description: RB.expectString
    });
    Object.assign(Q, G);
    let Y = new gw2({
      $metadata: UU(A),
      ...Q
    });
    return RB.decorateServiceException(Y, A.body);
  }, "de_ExpiredTokenExceptionRes");
  var up4 = t4(async (A, B) => {
    let Q = RB.map({});
    let Z = A.body;
    let G = RB.take(Z, {
      error: RB.expectString,
      error_description: RB.expectString
    });
    Object.assign(Q, G);
    let Y = new uw2({
      $metadata: UU(A),
      ...Q
    });
    return RB.decorateServiceException(Y, A.body);
  }, "de_InternalServerExceptionRes");
  var mp4 = t4(async (A, B) => {
    let Q = RB.map({});
    let Z = A.body;
    let G = RB.take(Z, {
      error: RB.expectString,
      error_description: RB.expectString
    });
    Object.assign(Q, G);
    let Y = new mw2({
      $metadata: UU(A),
      ...Q
    });
    return RB.decorateServiceException(Y, A.body);
  }, "de_InvalidClientExceptionRes");
  var dp4 = t4(async (A, B) => {
    let Q = RB.map({});
    let Z = A.body;
    let G = RB.take(Z, {
      error: RB.expectString,
      error_description: RB.expectString
    });
    Object.assign(Q, G);
    let Y = new dw2({
      $metadata: UU(A),
      ...Q
    });
    return RB.decorateServiceException(Y, A.body);
  }, "de_InvalidGrantExceptionRes");
  var cp4 = t4(async (A, B) => {
    let Q = RB.map({});
    let Z = A.body;
    let G = RB.take(Z, {
      error: RB.expectString,
      error_description: RB.expectString
    });
    Object.assign(Q, G);
    let Y = new cw2({
      $metadata: UU(A),
      ...Q
    });
    return RB.decorateServiceException(Y, A.body);
  }, "de_InvalidRequestExceptionRes");
  var lp4 = t4(async (A, B) => {
    let Q = RB.map({});
    let Z = A.body;
    let G = RB.take(Z, {
      error: RB.expectString,
      error_description: RB.expectString
    });
    Object.assign(Q, G);
    let Y = new lw2({
      $metadata: UU(A),
      ...Q
    });
    return RB.decorateServiceException(Y, A.body);
  }, "de_InvalidScopeExceptionRes");
  var pp4 = t4(async (A, B) => {
    let Q = RB.map({});
    let Z = A.body;
    let G = RB.take(Z, {
      error: RB.expectString,
      error_description: RB.expectString
    });
    Object.assign(Q, G);
    let Y = new pw2({
      $metadata: UU(A),
      ...Q
    });
    return RB.decorateServiceException(Y, A.body);
  }, "de_SlowDownExceptionRes");
  var ip4 = t4(async (A, B) => {
    let Q = RB.map({});
    let Z = A.body;
    let G = RB.take(Z, {
      error: RB.expectString,
      error_description: RB.expectString
    });
    Object.assign(Q, G);
    let Y = new iw2({
      $metadata: UU(A),
      ...Q
    });
    return RB.decorateServiceException(Y, A.body);
  }, "de_UnauthorizedClientExceptionRes");
  var np4 = t4(async (A, B) => {
    let Q = RB.map({});
    let Z = A.body;
    let G = RB.take(Z, {
      error: RB.expectString,
      error_description: RB.expectString
    });
    Object.assign(Q, G);
    let Y = new nw2({
      $metadata: UU(A),
      ...Q
    });
    return RB.decorateServiceException(Y, A.body);
  }, "de_UnsupportedGrantTypeExceptionRes");
  var UU = t4(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var aw2 = class extends xw2.Command.classBuilder().ep(Lp4).m(function (A, B, Q, Z) {
    return [jp4.getSerdePlugin(Q, this.serialize, this.deserialize), Sp4.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSSSOOIDCService", "CreateToken", {}).n("SSOOIDCClient", "CreateTokenCommand").f(fw2, hw2).ser(_p4).de(xp4).build() {
    static {
      t4(this, "CreateTokenCommand");
    }
  };
  var ap4 = {
    CreateTokenCommand: aw2
  };
  var sw2 = class extends _w2 {
    static {
      t4(this, "SSOOIDC");
    }
  };
  Pp4.createAggregatedClient(ap4, sw2);
}