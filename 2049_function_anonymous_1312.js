(jP8, d$2) => {
  var {
    defineProperty: OM1,
    getOwnPropertyDescriptor: Ql4,
    getOwnPropertyNames: Zl4
  } = Object;
  var Gl4 = Object.prototype.hasOwnProperty;
  var h6 = (A, B) => OM1(A, "name", {
    value: B,
    configurable: true
  });
  var Yl4 = (A, B) => {
    for (var Q in B) {
      OM1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Il4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Zl4(B)) {
        if (!Gl4.call(A, G) && G !== Q) {
          OM1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Ql4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Wl4 = A => Il4(OM1({}, "__esModule", {
    value: true
  }), A);
  var N$2 = {};
  Yl4(N$2, {
    GetRoleCredentialsCommand: () => g$2,
    GetRoleCredentialsRequestFilterSensitiveLog: () => T$2,
    GetRoleCredentialsResponseFilterSensitiveLog: () => S$2,
    InvalidRequestException: () => L$2,
    ListAccountRolesCommand: () => rG0,
    ListAccountRolesRequestFilterSensitiveLog: () => j$2,
    ListAccountsCommand: () => oG0,
    ListAccountsRequestFilterSensitiveLog: () => y$2,
    LogoutCommand: () => u$2,
    LogoutRequestFilterSensitiveLog: () => k$2,
    ResourceNotFoundException: () => M$2,
    RoleCredentialsFilterSensitiveLog: () => P$2,
    SSO: () => m$2,
    SSOClient: () => TM1,
    SSOServiceException: () => Qo,
    TooManyRequestsException: () => O$2,
    UnauthorizedException: () => R$2,
    __Client: () => xB.Client,
    paginateListAccountRoles: () => _l4,
    paginateListAccounts: () => xl4
  });
  d$2.exports = Wl4(N$2);
  var C$2 = pL1();
  var Jl4 = nL1();
  var Xl4 = rL1();
  var U$2 = e51();
  var Fl4 = $4();
  var sT = zB();
  var Vl4 = aY();
  var G81 = y6();
  var E$2 = g4();
  var $$2 = iG0();
  var Kl4 = h6(A => {
    return Object.assign(A, {
      useDualstackEndpoint: A.useDualstackEndpoint ?? false,
      useFipsEndpoint: A.useFipsEndpoint ?? false,
      defaultSigningName: "awsssoportal"
    });
  }, "resolveClientEndpointParameters");
  var RM1 = {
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
  var Hl4 = D$2();
  var w$2 = EM1();
  var q$2 = bz();
  var xB = k5();
  var zl4 = h6(A => {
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
  var Dl4 = h6(A => {
    return {
      httpAuthSchemes: A.httpAuthSchemes(),
      httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
      credentials: A.credentials()
    };
  }, "resolveHttpAuthRuntimeConfig");
  var Cl4 = h6((A, B) => {
    let Q = Object.assign(w$2.getAwsRegionExtensionConfiguration(A), xB.getDefaultExtensionConfiguration(A), q$2.getHttpHandlerExtensionConfiguration(A), zl4(A));
    B.forEach(Z => Z.configure(Q));
    return Object.assign(A, w$2.resolveAwsRegionExtensionConfiguration(Q), xB.resolveDefaultRuntimeConfig(Q), q$2.resolveHttpHandlerRuntimeConfig(Q), Dl4(Q));
  }, "resolveRuntimeExtensions");
  var TM1 = class extends xB.Client {
    static {
      h6(this, "SSOClient");
    }
    config;
    constructor(...[A]) {
      let B = Hl4.getRuntimeConfig(A || {});
      super(B);
      this.initConfig = B;
      let Q = Kl4(B);
      let Z = U$2.resolveUserAgentConfig(Q);
      let G = E$2.resolveRetryConfig(Z);
      let Y = Fl4.resolveRegionConfig(G);
      let I = C$2.resolveHostHeaderConfig(Y);
      let W = G81.resolveEndpointConfig(I);
      let J = $$2.resolveHttpAuthSchemeConfig(W);
      let X = Cl4(J, A?.extensions || []);
      this.config = X;
      this.middlewareStack.use(U$2.getUserAgentPlugin(this.config));
      this.middlewareStack.use(E$2.getRetryPlugin(this.config));
      this.middlewareStack.use(Vl4.getContentLengthPlugin(this.config));
      this.middlewareStack.use(C$2.getHostHeaderPlugin(this.config));
      this.middlewareStack.use(Jl4.getLoggerPlugin(this.config));
      this.middlewareStack.use(Xl4.getRecursionDetectionPlugin(this.config));
      this.middlewareStack.use(sT.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
        httpAuthSchemeParametersProvider: $$2.defaultSSOHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: h6(async F => new sT.DefaultIdentityProviderConfig({
          "aws.auth#sigv4": F.credentials
        }), "identityProviderConfigProvider")
      }));
      this.middlewareStack.use(sT.getHttpSigningPlugin(this.config));
    }
    destroy() {
      super.destroy();
    }
  };
  var PM1 = S7();
  var Qo = class A extends xB.ServiceException {
    static {
      h6(this, "SSOServiceException");
    }
    constructor(B) {
      super(B);
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var L$2 = class A extends Qo {
    static {
      h6(this, "InvalidRequestException");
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
  var M$2 = class A extends Qo {
    static {
      h6(this, "ResourceNotFoundException");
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
  var O$2 = class A extends Qo {
    static {
      h6(this, "TooManyRequestsException");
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
  var R$2 = class A extends Qo {
    static {
      h6(this, "UnauthorizedException");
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
  var T$2 = h6(A => ({
    ...A,
    ...(A.accessToken && {
      accessToken: xB.SENSITIVE_STRING
    })
  }), "GetRoleCredentialsRequestFilterSensitiveLog");
  var P$2 = h6(A => ({
    ...A,
    ...(A.secretAccessKey && {
      secretAccessKey: xB.SENSITIVE_STRING
    }),
    ...(A.sessionToken && {
      sessionToken: xB.SENSITIVE_STRING
    })
  }), "RoleCredentialsFilterSensitiveLog");
  var S$2 = h6(A => ({
    ...A,
    ...(A.roleCredentials && {
      roleCredentials: P$2(A.roleCredentials)
    })
  }), "GetRoleCredentialsResponseFilterSensitiveLog");
  var j$2 = h6(A => ({
    ...A,
    ...(A.accessToken && {
      accessToken: xB.SENSITIVE_STRING
    })
  }), "ListAccountRolesRequestFilterSensitiveLog");
  var y$2 = h6(A => ({
    ...A,
    ...(A.accessToken && {
      accessToken: xB.SENSITIVE_STRING
    })
  }), "ListAccountsRequestFilterSensitiveLog");
  var k$2 = h6(A => ({
    ...A,
    ...(A.accessToken && {
      accessToken: xB.SENSITIVE_STRING
    })
  }), "LogoutRequestFilterSensitiveLog");
  var Z81 = iK();
  var Ul4 = h6(async (A, B) => {
    let Q = sT.requestBuilder(A, B);
    let Z = xB.map({}, xB.isSerializableHeaderValue, {
      [yM1]: A[jM1]
    });
    Q.bp("/federation/credentials");
    let G = xB.map({
      [yl4]: [, xB.expectNonNull(A[jl4], "roleName")],
      [x$2]: [, xB.expectNonNull(A[_$2], "accountId")]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_GetRoleCredentialsCommand");
  var El4 = h6(async (A, B) => {
    let Q = sT.requestBuilder(A, B);
    let Z = xB.map({}, xB.isSerializableHeaderValue, {
      [yM1]: A[jM1]
    });
    Q.bp("/assignment/roles");
    let G = xB.map({
      [h$2]: [, A[f$2]],
      [b$2]: [() => A.maxResults !== undefined, () => A[v$2].toString()],
      [x$2]: [, xB.expectNonNull(A[_$2], "accountId")]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_ListAccountRolesCommand");
  var $l4 = h6(async (A, B) => {
    let Q = sT.requestBuilder(A, B);
    let Z = xB.map({}, xB.isSerializableHeaderValue, {
      [yM1]: A[jM1]
    });
    Q.bp("/assignment/accounts");
    let G = xB.map({
      [h$2]: [, A[f$2]],
      [b$2]: [() => A.maxResults !== undefined, () => A[v$2].toString()]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_ListAccountsCommand");
  var wl4 = h6(async (A, B) => {
    let Q = sT.requestBuilder(A, B);
    let Z = xB.map({}, xB.isSerializableHeaderValue, {
      [yM1]: A[jM1]
    });
    Q.bp("/logout");
    let G;
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_LogoutCommand");
  var ql4 = h6(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return SM1(A, B);
    }
    let Q = xB.map({
      $metadata: K_(A)
    });
    let Z = xB.expectNonNull(xB.expectObject(await Z81.parseJsonBody(A.body, B)), "body");
    let G = xB.take(Z, {
      roleCredentials: xB._json
    });
    Object.assign(Q, G);
    return Q;
  }, "de_GetRoleCredentialsCommand");
  var Nl4 = h6(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return SM1(A, B);
    }
    let Q = xB.map({
      $metadata: K_(A)
    });
    let Z = xB.expectNonNull(xB.expectObject(await Z81.parseJsonBody(A.body, B)), "body");
    let G = xB.take(Z, {
      nextToken: xB.expectString,
      roleList: xB._json
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ListAccountRolesCommand");
  var Ll4 = h6(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return SM1(A, B);
    }
    let Q = xB.map({
      $metadata: K_(A)
    });
    let Z = xB.expectNonNull(xB.expectObject(await Z81.parseJsonBody(A.body, B)), "body");
    let G = xB.take(Z, {
      accountList: xB._json,
      nextToken: xB.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ListAccountsCommand");
  var Ml4 = h6(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return SM1(A, B);
    }
    let Q = xB.map({
      $metadata: K_(A)
    });
    await xB.collectBody(A.body, B);
    return Q;
  }, "de_LogoutCommand");
  var SM1 = h6(async (A, B) => {
    let Q = {
      ...A,
      body: await Z81.parseJsonErrorBody(A.body, B)
    };
    let Z = Z81.loadRestJsonErrorCode(A, Q.body);
    switch (Z) {
      case "InvalidRequestException":
      case "com.amazonaws.sso#InvalidRequestException":
        throw await Rl4(Q, B);
      case "ResourceNotFoundException":
      case "com.amazonaws.sso#ResourceNotFoundException":
        throw await Tl4(Q, B);
      case "TooManyRequestsException":
      case "com.amazonaws.sso#TooManyRequestsException":
        throw await Pl4(Q, B);
      case "UnauthorizedException":
      case "com.amazonaws.sso#UnauthorizedException":
        throw await Sl4(Q, B);
      default:
        let G = Q.body;
        return Ol4({
          output: A,
          parsedBody: G,
          errorCode: Z
        });
    }
  }, "de_CommandError");
  var Ol4 = xB.withBaseException(Qo);
  var Rl4 = h6(async (A, B) => {
    let Q = xB.map({});
    let Z = A.body;
    let G = xB.take(Z, {
      message: xB.expectString
    });
    Object.assign(Q, G);
    let Y = new L$2({
      $metadata: K_(A),
      ...Q
    });
    return xB.decorateServiceException(Y, A.body);
  }, "de_InvalidRequestExceptionRes");
  var Tl4 = h6(async (A, B) => {
    let Q = xB.map({});
    let Z = A.body;
    let G = xB.take(Z, {
      message: xB.expectString
    });
    Object.assign(Q, G);
    let Y = new M$2({
      $metadata: K_(A),
      ...Q
    });
    return xB.decorateServiceException(Y, A.body);
  }, "de_ResourceNotFoundExceptionRes");
  var Pl4 = h6(async (A, B) => {
    let Q = xB.map({});
    let Z = A.body;
    let G = xB.take(Z, {
      message: xB.expectString
    });
    Object.assign(Q, G);
    let Y = new O$2({
      $metadata: K_(A),
      ...Q
    });
    return xB.decorateServiceException(Y, A.body);
  }, "de_TooManyRequestsExceptionRes");
  var Sl4 = h6(async (A, B) => {
    let Q = xB.map({});
    let Z = A.body;
    let G = xB.take(Z, {
      message: xB.expectString
    });
    Object.assign(Q, G);
    let Y = new R$2({
      $metadata: K_(A),
      ...Q
    });
    return xB.decorateServiceException(Y, A.body);
  }, "de_UnauthorizedExceptionRes");
  var K_ = h6(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var _$2 = "accountId";
  var jM1 = "accessToken";
  var x$2 = "account_id";
  var v$2 = "maxResults";
  var b$2 = "max_result";
  var f$2 = "nextToken";
  var h$2 = "next_token";
  var jl4 = "roleName";
  var yl4 = "role_name";
  var yM1 = "x-amz-sso_bearer_token";
  var g$2 = class extends xB.Command.classBuilder().ep(RM1).m(function (A, B, Q, Z) {
    return [PM1.getSerdePlugin(Q, this.serialize, this.deserialize), G81.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("SWBPortalService", "GetRoleCredentials", {}).n("SSOClient", "GetRoleCredentialsCommand").f(T$2, S$2).ser(Ul4).de(ql4).build() {
    static {
      h6(this, "GetRoleCredentialsCommand");
    }
  };
  var rG0 = class extends xB.Command.classBuilder().ep(RM1).m(function (A, B, Q, Z) {
    return [PM1.getSerdePlugin(Q, this.serialize, this.deserialize), G81.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("SWBPortalService", "ListAccountRoles", {}).n("SSOClient", "ListAccountRolesCommand").f(j$2, undefined).ser(El4).de(Nl4).build() {
    static {
      h6(this, "ListAccountRolesCommand");
    }
  };
  var oG0 = class extends xB.Command.classBuilder().ep(RM1).m(function (A, B, Q, Z) {
    return [PM1.getSerdePlugin(Q, this.serialize, this.deserialize), G81.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("SWBPortalService", "ListAccounts", {}).n("SSOClient", "ListAccountsCommand").f(y$2, undefined).ser($l4).de(Ll4).build() {
    static {
      h6(this, "ListAccountsCommand");
    }
  };
  var u$2 = class extends xB.Command.classBuilder().ep(RM1).m(function (A, B, Q, Z) {
    return [PM1.getSerdePlugin(Q, this.serialize, this.deserialize), G81.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("SWBPortalService", "Logout", {}).n("SSOClient", "LogoutCommand").f(k$2, undefined).ser(wl4).de(Ml4).build() {
    static {
      h6(this, "LogoutCommand");
    }
  };
  var kl4 = {
    GetRoleCredentialsCommand: g$2,
    ListAccountRolesCommand: rG0,
    ListAccountsCommand: oG0,
    LogoutCommand: u$2
  };
  var m$2 = class extends TM1 {
    static {
      h6(this, "SSO");
    }
  };
  xB.createAggregatedClient(kl4, m$2);
  var _l4 = sT.createPaginator(TM1, rG0, "nextToken", "nextToken", "maxResults");
  var xl4 = sT.createPaginator(TM1, oG0, "nextToken", "nextToken", "maxResults");
}