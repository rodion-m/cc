(Vz8, kTA) => {
  var {
    defineProperty: OU1,
    getOwnPropertyDescriptor: Yy9,
    getOwnPropertyNames: Iy9
  } = Object;
  var Wy9 = Object.prototype.hasOwnProperty;
  var n4 = (A, B) => OU1(A, "name", {
    value: B,
    configurable: true
  });
  var Jy9 = (A, B) => {
    for (var Q in B) {
      OU1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Xy9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Iy9(B)) {
        if (!Wy9.call(A, G) && G !== Q) {
          OU1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Yy9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Fy9 = A => Xy9(OU1({}, "__esModule", {
    value: true
  }), A);
  var HTA = {};
  Jy9(HTA, {
    $Command: () => CTA.Command,
    AccessDeniedException: () => UTA,
    AuthorizationPendingException: () => ETA,
    CreateTokenCommand: () => jTA,
    CreateTokenRequestFilterSensitiveLog: () => $TA,
    CreateTokenResponseFilterSensitiveLog: () => wTA,
    ExpiredTokenException: () => qTA,
    InternalServerException: () => NTA,
    InvalidClientException: () => LTA,
    InvalidGrantException: () => MTA,
    InvalidRequestException: () => OTA,
    InvalidScopeException: () => RTA,
    SSOOIDC: () => yTA,
    SSOOIDCClient: () => DTA,
    SSOOIDCServiceException: () => Hz,
    SlowDownException: () => TTA,
    UnauthorizedClientException: () => PTA,
    UnsupportedGrantTypeException: () => STA,
    __Client: () => zTA.Client
  });
  kTA.exports = Fy9(HTA);
  var ITA = H91();
  var Vy9 = z91();
  var Ky9 = D91();
  var WTA = Dn();
  var Hy9 = $4();
  var y10 = zB();
  var zy9 = aY();
  var Dy9 = y6();
  var JTA = g4();
  var zTA = V6();
  var XTA = R10();
  var Cy9 = n4(A => {
    return Object.assign(A, {
      useDualstackEndpoint: A.useDualstackEndpoint ?? false,
      useFipsEndpoint: A.useFipsEndpoint ?? false,
      defaultSigningName: "sso-oauth"
    });
  }, "resolveClientEndpointParameters");
  var Uy9 = {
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
  var Ey9 = YTA();
  var FTA = p91();
  var VTA = jK();
  var KTA = V6();
  var $y9 = n4(A => {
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
  var wy9 = n4(A => {
    return {
      httpAuthSchemes: A.httpAuthSchemes(),
      httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
      credentials: A.credentials()
    };
  }, "resolveHttpAuthRuntimeConfig");
  var qy9 = n4((A, B) => {
    let Q = Object.assign(FTA.getAwsRegionExtensionConfiguration(A), KTA.getDefaultExtensionConfiguration(A), VTA.getHttpHandlerExtensionConfiguration(A), $y9(A));
    B.forEach(Z => Z.configure(Q));
    return Object.assign(A, FTA.resolveAwsRegionExtensionConfiguration(Q), KTA.resolveDefaultRuntimeConfig(Q), VTA.resolveHttpHandlerRuntimeConfig(Q), wy9(Q));
  }, "resolveRuntimeExtensions");
  var DTA = class extends zTA.Client {
    static {
      n4(this, "SSOOIDCClient");
    }
    config;
    constructor(...[A]) {
      let B = Ey9.getRuntimeConfig(A || {});
      super(B);
      this.initConfig = B;
      let Q = Cy9(B);
      let Z = WTA.resolveUserAgentConfig(Q);
      let G = JTA.resolveRetryConfig(Z);
      let Y = Hy9.resolveRegionConfig(G);
      let I = ITA.resolveHostHeaderConfig(Y);
      let W = Dy9.resolveEndpointConfig(I);
      let J = XTA.resolveHttpAuthSchemeConfig(W);
      let X = qy9(J, A?.extensions || []);
      this.config = X;
      this.middlewareStack.use(WTA.getUserAgentPlugin(this.config));
      this.middlewareStack.use(JTA.getRetryPlugin(this.config));
      this.middlewareStack.use(zy9.getContentLengthPlugin(this.config));
      this.middlewareStack.use(ITA.getHostHeaderPlugin(this.config));
      this.middlewareStack.use(Vy9.getLoggerPlugin(this.config));
      this.middlewareStack.use(Ky9.getRecursionDetectionPlugin(this.config));
      this.middlewareStack.use(y10.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
        httpAuthSchemeParametersProvider: XTA.defaultSSOOIDCHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: n4(async F => new y10.DefaultIdentityProviderConfig({
          "aws.auth#sigv4": F.credentials
        }), "identityProviderConfigProvider")
      }));
      this.middlewareStack.use(y10.getHttpSigningPlugin(this.config));
    }
    destroy() {
      super.destroy();
    }
  };
  var Ny9 = V6();
  var Ly9 = y6();
  var My9 = S7();
  var CTA = V6();
  var Tn = V6();
  var Oy9 = V6();
  var Hz = class A extends Oy9.ServiceException {
    static {
      n4(this, "SSOOIDCServiceException");
    }
    constructor(B) {
      super(B);
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var UTA = class A extends Hz {
    static {
      n4(this, "AccessDeniedException");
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
  var ETA = class A extends Hz {
    static {
      n4(this, "AuthorizationPendingException");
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
  var $TA = n4(A => ({
    ...A,
    ...(A.clientSecret && {
      clientSecret: Tn.SENSITIVE_STRING
    }),
    ...(A.refreshToken && {
      refreshToken: Tn.SENSITIVE_STRING
    }),
    ...(A.codeVerifier && {
      codeVerifier: Tn.SENSITIVE_STRING
    })
  }), "CreateTokenRequestFilterSensitiveLog");
  var wTA = n4(A => ({
    ...A,
    ...(A.accessToken && {
      accessToken: Tn.SENSITIVE_STRING
    }),
    ...(A.refreshToken && {
      refreshToken: Tn.SENSITIVE_STRING
    }),
    ...(A.idToken && {
      idToken: Tn.SENSITIVE_STRING
    })
  }), "CreateTokenResponseFilterSensitiveLog");
  var qTA = class A extends Hz {
    static {
      n4(this, "ExpiredTokenException");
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
  var NTA = class A extends Hz {
    static {
      n4(this, "InternalServerException");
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
  var LTA = class A extends Hz {
    static {
      n4(this, "InvalidClientException");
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
  var MTA = class A extends Hz {
    static {
      n4(this, "InvalidGrantException");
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
  var OTA = class A extends Hz {
    static {
      n4(this, "InvalidRequestException");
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
  var RTA = class A extends Hz {
    static {
      n4(this, "InvalidScopeException");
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
  var TTA = class A extends Hz {
    static {
      n4(this, "SlowDownException");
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
  var PTA = class A extends Hz {
    static {
      n4(this, "UnauthorizedClientException");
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
  var STA = class A extends Hz {
    static {
      n4(this, "UnsupportedGrantTypeException");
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
  var k10 = MW();
  var Ry9 = zB();
  var qB = V6();
  var Ty9 = n4(async (A, B) => {
    let Q = Ry9.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/token");
    let G;
    G = JSON.stringify(qB.take(A, {
      clientId: [],
      clientSecret: [],
      code: [],
      codeVerifier: [],
      deviceCode: [],
      grantType: [],
      redirectUri: [],
      refreshToken: [],
      scope: n4(Y => qB._json(Y), "scope")
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_CreateTokenCommand");
  var Py9 = n4(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return Sy9(A, B);
    }
    let Q = qB.map({
      $metadata: OC(A)
    });
    let Z = qB.expectNonNull(qB.expectObject(await k10.parseJsonBody(A.body, B)), "body");
    let G = qB.take(Z, {
      accessToken: qB.expectString,
      expiresIn: qB.expectInt32,
      idToken: qB.expectString,
      refreshToken: qB.expectString,
      tokenType: qB.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_CreateTokenCommand");
  var Sy9 = n4(async (A, B) => {
    let Q = {
      ...A,
      body: await k10.parseJsonErrorBody(A.body, B)
    };
    let Z = k10.loadRestJsonErrorCode(A, Q.body);
    switch (Z) {
      case "AccessDeniedException":
      case "com.amazonaws.ssooidc#AccessDeniedException":
        throw await yy9(Q, B);
      case "AuthorizationPendingException":
      case "com.amazonaws.ssooidc#AuthorizationPendingException":
        throw await ky9(Q, B);
      case "ExpiredTokenException":
      case "com.amazonaws.ssooidc#ExpiredTokenException":
        throw await _y9(Q, B);
      case "InternalServerException":
      case "com.amazonaws.ssooidc#InternalServerException":
        throw await xy9(Q, B);
      case "InvalidClientException":
      case "com.amazonaws.ssooidc#InvalidClientException":
        throw await vy9(Q, B);
      case "InvalidGrantException":
      case "com.amazonaws.ssooidc#InvalidGrantException":
        throw await by9(Q, B);
      case "InvalidRequestException":
      case "com.amazonaws.ssooidc#InvalidRequestException":
        throw await fy9(Q, B);
      case "InvalidScopeException":
      case "com.amazonaws.ssooidc#InvalidScopeException":
        throw await hy9(Q, B);
      case "SlowDownException":
      case "com.amazonaws.ssooidc#SlowDownException":
        throw await gy9(Q, B);
      case "UnauthorizedClientException":
      case "com.amazonaws.ssooidc#UnauthorizedClientException":
        throw await uy9(Q, B);
      case "UnsupportedGrantTypeException":
      case "com.amazonaws.ssooidc#UnsupportedGrantTypeException":
        throw await my9(Q, B);
      default:
        let G = Q.body;
        return jy9({
          output: A,
          parsedBody: G,
          errorCode: Z
        });
    }
  }, "de_CommandError");
  var jy9 = qB.withBaseException(Hz);
  var yy9 = n4(async (A, B) => {
    let Q = qB.map({});
    let Z = A.body;
    let G = qB.take(Z, {
      error: qB.expectString,
      error_description: qB.expectString
    });
    Object.assign(Q, G);
    let Y = new UTA({
      $metadata: OC(A),
      ...Q
    });
    return qB.decorateServiceException(Y, A.body);
  }, "de_AccessDeniedExceptionRes");
  var ky9 = n4(async (A, B) => {
    let Q = qB.map({});
    let Z = A.body;
    let G = qB.take(Z, {
      error: qB.expectString,
      error_description: qB.expectString
    });
    Object.assign(Q, G);
    let Y = new ETA({
      $metadata: OC(A),
      ...Q
    });
    return qB.decorateServiceException(Y, A.body);
  }, "de_AuthorizationPendingExceptionRes");
  var _y9 = n4(async (A, B) => {
    let Q = qB.map({});
    let Z = A.body;
    let G = qB.take(Z, {
      error: qB.expectString,
      error_description: qB.expectString
    });
    Object.assign(Q, G);
    let Y = new qTA({
      $metadata: OC(A),
      ...Q
    });
    return qB.decorateServiceException(Y, A.body);
  }, "de_ExpiredTokenExceptionRes");
  var xy9 = n4(async (A, B) => {
    let Q = qB.map({});
    let Z = A.body;
    let G = qB.take(Z, {
      error: qB.expectString,
      error_description: qB.expectString
    });
    Object.assign(Q, G);
    let Y = new NTA({
      $metadata: OC(A),
      ...Q
    });
    return qB.decorateServiceException(Y, A.body);
  }, "de_InternalServerExceptionRes");
  var vy9 = n4(async (A, B) => {
    let Q = qB.map({});
    let Z = A.body;
    let G = qB.take(Z, {
      error: qB.expectString,
      error_description: qB.expectString
    });
    Object.assign(Q, G);
    let Y = new LTA({
      $metadata: OC(A),
      ...Q
    });
    return qB.decorateServiceException(Y, A.body);
  }, "de_InvalidClientExceptionRes");
  var by9 = n4(async (A, B) => {
    let Q = qB.map({});
    let Z = A.body;
    let G = qB.take(Z, {
      error: qB.expectString,
      error_description: qB.expectString
    });
    Object.assign(Q, G);
    let Y = new MTA({
      $metadata: OC(A),
      ...Q
    });
    return qB.decorateServiceException(Y, A.body);
  }, "de_InvalidGrantExceptionRes");
  var fy9 = n4(async (A, B) => {
    let Q = qB.map({});
    let Z = A.body;
    let G = qB.take(Z, {
      error: qB.expectString,
      error_description: qB.expectString
    });
    Object.assign(Q, G);
    let Y = new OTA({
      $metadata: OC(A),
      ...Q
    });
    return qB.decorateServiceException(Y, A.body);
  }, "de_InvalidRequestExceptionRes");
  var hy9 = n4(async (A, B) => {
    let Q = qB.map({});
    let Z = A.body;
    let G = qB.take(Z, {
      error: qB.expectString,
      error_description: qB.expectString
    });
    Object.assign(Q, G);
    let Y = new RTA({
      $metadata: OC(A),
      ...Q
    });
    return qB.decorateServiceException(Y, A.body);
  }, "de_InvalidScopeExceptionRes");
  var gy9 = n4(async (A, B) => {
    let Q = qB.map({});
    let Z = A.body;
    let G = qB.take(Z, {
      error: qB.expectString,
      error_description: qB.expectString
    });
    Object.assign(Q, G);
    let Y = new TTA({
      $metadata: OC(A),
      ...Q
    });
    return qB.decorateServiceException(Y, A.body);
  }, "de_SlowDownExceptionRes");
  var uy9 = n4(async (A, B) => {
    let Q = qB.map({});
    let Z = A.body;
    let G = qB.take(Z, {
      error: qB.expectString,
      error_description: qB.expectString
    });
    Object.assign(Q, G);
    let Y = new PTA({
      $metadata: OC(A),
      ...Q
    });
    return qB.decorateServiceException(Y, A.body);
  }, "de_UnauthorizedClientExceptionRes");
  var my9 = n4(async (A, B) => {
    let Q = qB.map({});
    let Z = A.body;
    let G = qB.take(Z, {
      error: qB.expectString,
      error_description: qB.expectString
    });
    Object.assign(Q, G);
    let Y = new STA({
      $metadata: OC(A),
      ...Q
    });
    return qB.decorateServiceException(Y, A.body);
  }, "de_UnsupportedGrantTypeExceptionRes");
  var OC = n4(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var jTA = class extends CTA.Command.classBuilder().ep(Uy9).m(function (A, B, Q, Z) {
    return [My9.getSerdePlugin(Q, this.serialize, this.deserialize), Ly9.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSSSOOIDCService", "CreateToken", {}).n("SSOOIDCClient", "CreateTokenCommand").f($TA, wTA).ser(Ty9).de(Py9).build() {
    static {
      n4(this, "CreateTokenCommand");
    }
  };
  var dy9 = {
    CreateTokenCommand: jTA
  };
  var yTA = class extends DTA {
    static {
      n4(this, "SSOOIDC");
    }
  };
  Ny9.createAggregatedClient(dy9, yTA);
}