(LL8, S42) => {
  var {
    defineProperty: YN1,
    getOwnPropertyDescriptor: FD4,
    getOwnPropertyNames: VD4
  } = Object;
  var KD4 = Object.prototype.hasOwnProperty;
  var b6 = (A, B) => YN1(A, "name", {
    value: B,
    configurable: true
  });
  var HD4 = (A, B) => {
    for (var Q in B) {
      YN1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var zD4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of VD4(B)) {
        if (!KD4.call(A, G) && G !== Q) {
          YN1(A, G, {
            get: () => B[G],
            enumerable: !(Z = FD4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var DD4 = A => zD4(YN1({}, "__esModule", {
    value: true
  }), A);
  var X42 = {};
  HD4(X42, {
    GetRoleCredentialsCommand: () => R42,
    GetRoleCredentialsRequestFilterSensitiveLog: () => z42,
    GetRoleCredentialsResponseFilterSensitiveLog: () => C42,
    InvalidRequestException: () => F42,
    ListAccountRolesCommand: () => s60,
    ListAccountRolesRequestFilterSensitiveLog: () => U42,
    ListAccountsCommand: () => r60,
    ListAccountsRequestFilterSensitiveLog: () => E42,
    LogoutCommand: () => T42,
    LogoutRequestFilterSensitiveLog: () => $42,
    ResourceNotFoundException: () => V42,
    RoleCredentialsFilterSensitiveLog: () => D42,
    SSO: () => P42,
    SSOClient: () => WN1,
    SSOServiceException: () => us,
    TooManyRequestsException: () => K42,
    UnauthorizedException: () => H42,
    __Client: () => kB.Client,
    paginateListAccountRoles: () => mD4,
    paginateListAccounts: () => dD4
  });
  S42.exports = DD4(X42);
  var Z42 = e61();
  var CD4 = A51();
  var UD4 = B51();
  var G42 = vs();
  var ED4 = $4();
  var UT = zB();
  var $D4 = aY();
  var K51 = y6();
  var Y42 = g4();
  var I42 = l60();
  var wD4 = b6(A => {
    return Object.assign(A, {
      useDualstackEndpoint: A.useDualstackEndpoint ?? false,
      useFipsEndpoint: A.useFipsEndpoint ?? false,
      defaultSigningName: "awsssoportal"
    });
  }, "resolveClientEndpointParameters");
  var IN1 = {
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
  var qD4 = r92();
  var W42 = F51();
  var J42 = BV();
  var kB = u4();
  var ND4 = b6(A => {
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
  var LD4 = b6(A => {
    return {
      httpAuthSchemes: A.httpAuthSchemes(),
      httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
      credentials: A.credentials()
    };
  }, "resolveHttpAuthRuntimeConfig");
  var MD4 = b6((A, B) => {
    let Q = Object.assign(W42.getAwsRegionExtensionConfiguration(A), kB.getDefaultExtensionConfiguration(A), J42.getHttpHandlerExtensionConfiguration(A), ND4(A));
    B.forEach(Z => Z.configure(Q));
    return Object.assign(A, W42.resolveAwsRegionExtensionConfiguration(Q), kB.resolveDefaultRuntimeConfig(Q), J42.resolveHttpHandlerRuntimeConfig(Q), LD4(Q));
  }, "resolveRuntimeExtensions");
  var WN1 = class extends kB.Client {
    static {
      b6(this, "SSOClient");
    }
    config;
    constructor(...[A]) {
      let B = qD4.getRuntimeConfig(A || {});
      super(B);
      this.initConfig = B;
      let Q = wD4(B);
      let Z = G42.resolveUserAgentConfig(Q);
      let G = Y42.resolveRetryConfig(Z);
      let Y = ED4.resolveRegionConfig(G);
      let I = Z42.resolveHostHeaderConfig(Y);
      let W = K51.resolveEndpointConfig(I);
      let J = I42.resolveHttpAuthSchemeConfig(W);
      let X = MD4(J, A?.extensions || []);
      this.config = X;
      this.middlewareStack.use(G42.getUserAgentPlugin(this.config));
      this.middlewareStack.use(Y42.getRetryPlugin(this.config));
      this.middlewareStack.use($D4.getContentLengthPlugin(this.config));
      this.middlewareStack.use(Z42.getHostHeaderPlugin(this.config));
      this.middlewareStack.use(CD4.getLoggerPlugin(this.config));
      this.middlewareStack.use(UD4.getRecursionDetectionPlugin(this.config));
      this.middlewareStack.use(UT.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
        httpAuthSchemeParametersProvider: I42.defaultSSOHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: b6(async F => new UT.DefaultIdentityProviderConfig({
          "aws.auth#sigv4": F.credentials
        }), "identityProviderConfigProvider")
      }));
      this.middlewareStack.use(UT.getHttpSigningPlugin(this.config));
    }
    destroy() {
      super.destroy();
    }
  };
  var JN1 = S7();
  var us = class A extends kB.ServiceException {
    static {
      b6(this, "SSOServiceException");
    }
    constructor(B) {
      super(B);
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var F42 = class A extends us {
    static {
      b6(this, "InvalidRequestException");
    }
    name = "InvalidRequestException";
    $fault = "client";
    constructor(B) {
      super({
        name: "InvalidRequestException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var V42 = class A extends us {
    static {
      b6(this, "ResourceNotFoundException");
    }
    name = "ResourceNotFoundException";
    $fault = "client";
    constructor(B) {
      super({
        name: "ResourceNotFoundException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var K42 = class A extends us {
    static {
      b6(this, "TooManyRequestsException");
    }
    name = "TooManyRequestsException";
    $fault = "client";
    constructor(B) {
      super({
        name: "TooManyRequestsException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var H42 = class A extends us {
    static {
      b6(this, "UnauthorizedException");
    }
    name = "UnauthorizedException";
    $fault = "client";
    constructor(B) {
      super({
        name: "UnauthorizedException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var z42 = b6(A => ({
    ...A,
    ...(A.accessToken && {
      accessToken: kB.SENSITIVE_STRING
    })
  }), "GetRoleCredentialsRequestFilterSensitiveLog");
  var D42 = b6(A => ({
    ...A,
    ...(A.secretAccessKey && {
      secretAccessKey: kB.SENSITIVE_STRING
    }),
    ...(A.sessionToken && {
      sessionToken: kB.SENSITIVE_STRING
    })
  }), "RoleCredentialsFilterSensitiveLog");
  var C42 = b6(A => ({
    ...A,
    ...(A.roleCredentials && {
      roleCredentials: D42(A.roleCredentials)
    })
  }), "GetRoleCredentialsResponseFilterSensitiveLog");
  var U42 = b6(A => ({
    ...A,
    ...(A.accessToken && {
      accessToken: kB.SENSITIVE_STRING
    })
  }), "ListAccountRolesRequestFilterSensitiveLog");
  var E42 = b6(A => ({
    ...A,
    ...(A.accessToken && {
      accessToken: kB.SENSITIVE_STRING
    })
  }), "ListAccountsRequestFilterSensitiveLog");
  var $42 = b6(A => ({
    ...A,
    ...(A.accessToken && {
      accessToken: kB.SENSITIVE_STRING
    })
  }), "LogoutRequestFilterSensitiveLog");
  var V51 = SW();
  var OD4 = b6(async (A, B) => {
    let Q = UT.requestBuilder(A, B);
    let Z = kB.map({}, kB.isSerializableHeaderValue, {
      [VN1]: A[FN1]
    });
    Q.bp("/federation/credentials");
    let G = kB.map({
      [gD4]: [, kB.expectNonNull(A[hD4], "roleName")],
      [q42]: [, kB.expectNonNull(A[w42], "accountId")]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_GetRoleCredentialsCommand");
  var RD4 = b6(async (A, B) => {
    let Q = UT.requestBuilder(A, B);
    let Z = kB.map({}, kB.isSerializableHeaderValue, {
      [VN1]: A[FN1]
    });
    Q.bp("/assignment/roles");
    let G = kB.map({
      [O42]: [, A[M42]],
      [L42]: [() => A.maxResults !== undefined, () => A[N42].toString()],
      [q42]: [, kB.expectNonNull(A[w42], "accountId")]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_ListAccountRolesCommand");
  var TD4 = b6(async (A, B) => {
    let Q = UT.requestBuilder(A, B);
    let Z = kB.map({}, kB.isSerializableHeaderValue, {
      [VN1]: A[FN1]
    });
    Q.bp("/assignment/accounts");
    let G = kB.map({
      [O42]: [, A[M42]],
      [L42]: [() => A.maxResults !== undefined, () => A[N42].toString()]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_ListAccountsCommand");
  var PD4 = b6(async (A, B) => {
    let Q = UT.requestBuilder(A, B);
    let Z = kB.map({}, kB.isSerializableHeaderValue, {
      [VN1]: A[FN1]
    });
    Q.bp("/logout");
    let G;
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_LogoutCommand");
  var SD4 = b6(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return XN1(A, B);
    }
    let Q = kB.map({
      $metadata: pk(A)
    });
    let Z = kB.expectNonNull(kB.expectObject(await V51.parseJsonBody(A.body, B)), "body");
    let G = kB.take(Z, {
      roleCredentials: kB._json
    });
    Object.assign(Q, G);
    return Q;
  }, "de_GetRoleCredentialsCommand");
  var jD4 = b6(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return XN1(A, B);
    }
    let Q = kB.map({
      $metadata: pk(A)
    });
    let Z = kB.expectNonNull(kB.expectObject(await V51.parseJsonBody(A.body, B)), "body");
    let G = kB.take(Z, {
      nextToken: kB.expectString,
      roleList: kB._json
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ListAccountRolesCommand");
  var yD4 = b6(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return XN1(A, B);
    }
    let Q = kB.map({
      $metadata: pk(A)
    });
    let Z = kB.expectNonNull(kB.expectObject(await V51.parseJsonBody(A.body, B)), "body");
    let G = kB.take(Z, {
      accountList: kB._json,
      nextToken: kB.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ListAccountsCommand");
  var kD4 = b6(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return XN1(A, B);
    }
    let Q = kB.map({
      $metadata: pk(A)
    });
    await kB.collectBody(A.body, B);
    return Q;
  }, "de_LogoutCommand");
  var XN1 = b6(async (A, B) => {
    let Q = {
      ...A,
      body: await V51.parseJsonErrorBody(A.body, B)
    };
    let Z = V51.loadRestJsonErrorCode(A, Q.body);
    switch (Z) {
      case "InvalidRequestException":
      case "com.amazonaws.sso#InvalidRequestException":
        throw await xD4(Q, B);
      case "ResourceNotFoundException":
      case "com.amazonaws.sso#ResourceNotFoundException":
        throw await vD4(Q, B);
      case "TooManyRequestsException":
      case "com.amazonaws.sso#TooManyRequestsException":
        throw await bD4(Q, B);
      case "UnauthorizedException":
      case "com.amazonaws.sso#UnauthorizedException":
        throw await fD4(Q, B);
      default:
        let G = Q.body;
        return _D4({
          output: A,
          parsedBody: G,
          errorCode: Z
        });
    }
  }, "de_CommandError");
  var _D4 = kB.withBaseException(us);
  var xD4 = b6(async (A, B) => {
    let Q = kB.map({});
    let Z = A.body;
    let G = kB.take(Z, {
      message: kB.expectString
    });
    Object.assign(Q, G);
    let Y = new F42({
      $metadata: pk(A),
      ...Q
    });
    return kB.decorateServiceException(Y, A.body);
  }, "de_InvalidRequestExceptionRes");
  var vD4 = b6(async (A, B) => {
    let Q = kB.map({});
    let Z = A.body;
    let G = kB.take(Z, {
      message: kB.expectString
    });
    Object.assign(Q, G);
    let Y = new V42({
      $metadata: pk(A),
      ...Q
    });
    return kB.decorateServiceException(Y, A.body);
  }, "de_ResourceNotFoundExceptionRes");
  var bD4 = b6(async (A, B) => {
    let Q = kB.map({});
    let Z = A.body;
    let G = kB.take(Z, {
      message: kB.expectString
    });
    Object.assign(Q, G);
    let Y = new K42({
      $metadata: pk(A),
      ...Q
    });
    return kB.decorateServiceException(Y, A.body);
  }, "de_TooManyRequestsExceptionRes");
  var fD4 = b6(async (A, B) => {
    let Q = kB.map({});
    let Z = A.body;
    let G = kB.take(Z, {
      message: kB.expectString
    });
    Object.assign(Q, G);
    let Y = new H42({
      $metadata: pk(A),
      ...Q
    });
    return kB.decorateServiceException(Y, A.body);
  }, "de_UnauthorizedExceptionRes");
  var pk = b6(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var w42 = "accountId";
  var FN1 = "accessToken";
  var q42 = "account_id";
  var N42 = "maxResults";
  var L42 = "max_result";
  var M42 = "nextToken";
  var O42 = "next_token";
  var hD4 = "roleName";
  var gD4 = "role_name";
  var VN1 = "x-amz-sso_bearer_token";
  var R42 = class extends kB.Command.classBuilder().ep(IN1).m(function (A, B, Q, Z) {
    return [JN1.getSerdePlugin(Q, this.serialize, this.deserialize), K51.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("SWBPortalService", "GetRoleCredentials", {}).n("SSOClient", "GetRoleCredentialsCommand").f(z42, C42).ser(OD4).de(SD4).build() {
    static {
      b6(this, "GetRoleCredentialsCommand");
    }
  };
  var s60 = class extends kB.Command.classBuilder().ep(IN1).m(function (A, B, Q, Z) {
    return [JN1.getSerdePlugin(Q, this.serialize, this.deserialize), K51.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("SWBPortalService", "ListAccountRoles", {}).n("SSOClient", "ListAccountRolesCommand").f(U42, undefined).ser(RD4).de(jD4).build() {
    static {
      b6(this, "ListAccountRolesCommand");
    }
  };
  var r60 = class extends kB.Command.classBuilder().ep(IN1).m(function (A, B, Q, Z) {
    return [JN1.getSerdePlugin(Q, this.serialize, this.deserialize), K51.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("SWBPortalService", "ListAccounts", {}).n("SSOClient", "ListAccountsCommand").f(E42, undefined).ser(TD4).de(yD4).build() {
    static {
      b6(this, "ListAccountsCommand");
    }
  };
  var T42 = class extends kB.Command.classBuilder().ep(IN1).m(function (A, B, Q, Z) {
    return [JN1.getSerdePlugin(Q, this.serialize, this.deserialize), K51.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("SWBPortalService", "Logout", {}).n("SSOClient", "LogoutCommand").f($42, undefined).ser(PD4).de(kD4).build() {
    static {
      b6(this, "LogoutCommand");
    }
  };
  var uD4 = {
    GetRoleCredentialsCommand: R42,
    ListAccountRolesCommand: s60,
    ListAccountsCommand: r60,
    LogoutCommand: T42
  };
  var P42 = class extends WN1 {
    static {
      b6(this, "SSO");
    }
  };
  kB.createAggregatedClient(uD4, P42);
  var mD4 = UT.createPaginator(WN1, s60, "nextToken", "nextToken", "maxResults");
  var dD4 = UT.createPaginator(WN1, r60, "nextToken", "nextToken", "maxResults");
}