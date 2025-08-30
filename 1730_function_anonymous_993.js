(_U8, dmA) => {
  var {
    defineProperty: Q$1,
    getOwnPropertyDescriptor: Gt9,
    getOwnPropertyNames: Yt9
  } = Object;
  var It9 = Object.prototype.hasOwnProperty;
  var _6 = (A, B) => Q$1(A, "name", {
    value: B,
    configurable: true
  });
  var Wt9 = (A, B) => {
    for (var Q in B) {
      Q$1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Jt9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Yt9(B)) {
        if (!It9.call(A, G) && G !== Q) {
          Q$1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Gt9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Xt9 = A => Jt9(Q$1({}, "__esModule", {
    value: true
  }), A);
  var NmA = {};
  Wt9(NmA, {
    GetRoleCredentialsCommand: () => gmA,
    GetRoleCredentialsRequestFilterSensitiveLog: () => TmA,
    GetRoleCredentialsResponseFilterSensitiveLog: () => SmA,
    InvalidRequestException: () => LmA,
    ListAccountRolesCommand: () => m20,
    ListAccountRolesRequestFilterSensitiveLog: () => jmA,
    ListAccountsCommand: () => d20,
    ListAccountsRequestFilterSensitiveLog: () => ymA,
    LogoutCommand: () => umA,
    LogoutRequestFilterSensitiveLog: () => kmA,
    ResourceNotFoundException: () => MmA,
    RoleCredentialsFilterSensitiveLog: () => PmA,
    SSO: () => mmA,
    SSOClient: () => G$1,
    SSOServiceException: () => Wa,
    TooManyRequestsException: () => OmA,
    UnauthorizedException: () => RmA,
    __Client: () => yB.Client,
    paginateListAccountRoles: () => vt9,
    paginateListAccounts: () => bt9
  });
  dmA.exports = Xt9(NmA);
  var CmA = X41();
  var Ft9 = F41();
  var Vt9 = V41();
  var UmA = tn();
  var Kt9 = $4();
  var aR = zB();
  var Ht9 = aY();
  var P41 = y6();
  var EmA = g4();
  var $mA = w20();
  var zt9 = _6(A => {
    return Object.assign(A, {
      useDualstackEndpoint: A.useDualstackEndpoint ?? false,
      useFipsEndpoint: A.useFipsEndpoint ?? false,
      defaultSigningName: "awsssoportal"
    });
  }, "resolveClientEndpointParameters");
  var Z$1 = {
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
  var Dt9 = ZmA();
  var wmA = R41();
  var qmA = DmA();
  var yB = M41();
  var Ct9 = _6(A => {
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
  var Ut9 = _6(A => {
    return {
      httpAuthSchemes: A.httpAuthSchemes(),
      httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
      credentials: A.credentials()
    };
  }, "resolveHttpAuthRuntimeConfig");
  var Et9 = _6((A, B) => {
    let Q = Object.assign(wmA.getAwsRegionExtensionConfiguration(A), yB.getDefaultExtensionConfiguration(A), qmA.getHttpHandlerExtensionConfiguration(A), Ct9(A));
    B.forEach(Z => Z.configure(Q));
    return Object.assign(A, wmA.resolveAwsRegionExtensionConfiguration(Q), yB.resolveDefaultRuntimeConfig(Q), qmA.resolveHttpHandlerRuntimeConfig(Q), Ut9(Q));
  }, "resolveRuntimeExtensions");
  var G$1 = class extends yB.Client {
    static {
      _6(this, "SSOClient");
    }
    config;
    constructor(...[A]) {
      let B = Dt9.getRuntimeConfig(A || {});
      super(B);
      this.initConfig = B;
      let Q = zt9(B);
      let Z = UmA.resolveUserAgentConfig(Q);
      let G = EmA.resolveRetryConfig(Z);
      let Y = Kt9.resolveRegionConfig(G);
      let I = CmA.resolveHostHeaderConfig(Y);
      let W = P41.resolveEndpointConfig(I);
      let J = $mA.resolveHttpAuthSchemeConfig(W);
      let X = Et9(J, A?.extensions || []);
      this.config = X;
      this.middlewareStack.use(UmA.getUserAgentPlugin(this.config));
      this.middlewareStack.use(EmA.getRetryPlugin(this.config));
      this.middlewareStack.use(Ht9.getContentLengthPlugin(this.config));
      this.middlewareStack.use(CmA.getHostHeaderPlugin(this.config));
      this.middlewareStack.use(Ft9.getLoggerPlugin(this.config));
      this.middlewareStack.use(Vt9.getRecursionDetectionPlugin(this.config));
      this.middlewareStack.use(aR.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
        httpAuthSchemeParametersProvider: $mA.defaultSSOHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: _6(async F => new aR.DefaultIdentityProviderConfig({
          "aws.auth#sigv4": F.credentials
        }), "identityProviderConfigProvider")
      }));
      this.middlewareStack.use(aR.getHttpSigningPlugin(this.config));
    }
    destroy() {
      super.destroy();
    }
  };
  var Y$1 = S7();
  var Wa = class A extends yB.ServiceException {
    static {
      _6(this, "SSOServiceException");
    }
    constructor(B) {
      super(B);
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var LmA = class A extends Wa {
    static {
      _6(this, "InvalidRequestException");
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
  var MmA = class A extends Wa {
    static {
      _6(this, "ResourceNotFoundException");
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
  var OmA = class A extends Wa {
    static {
      _6(this, "TooManyRequestsException");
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
  var RmA = class A extends Wa {
    static {
      _6(this, "UnauthorizedException");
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
  var TmA = _6(A => ({
    ...A,
    ...(A.accessToken && {
      accessToken: yB.SENSITIVE_STRING
    })
  }), "GetRoleCredentialsRequestFilterSensitiveLog");
  var PmA = _6(A => ({
    ...A,
    ...(A.secretAccessKey && {
      secretAccessKey: yB.SENSITIVE_STRING
    }),
    ...(A.sessionToken && {
      sessionToken: yB.SENSITIVE_STRING
    })
  }), "RoleCredentialsFilterSensitiveLog");
  var SmA = _6(A => ({
    ...A,
    ...(A.roleCredentials && {
      roleCredentials: PmA(A.roleCredentials)
    })
  }), "GetRoleCredentialsResponseFilterSensitiveLog");
  var jmA = _6(A => ({
    ...A,
    ...(A.accessToken && {
      accessToken: yB.SENSITIVE_STRING
    })
  }), "ListAccountRolesRequestFilterSensitiveLog");
  var ymA = _6(A => ({
    ...A,
    ...(A.accessToken && {
      accessToken: yB.SENSITIVE_STRING
    })
  }), "ListAccountsRequestFilterSensitiveLog");
  var kmA = _6(A => ({
    ...A,
    ...(A.accessToken && {
      accessToken: yB.SENSITIVE_STRING
    })
  }), "LogoutRequestFilterSensitiveLog");
  var T41 = OW();
  var $t9 = _6(async (A, B) => {
    let Q = aR.requestBuilder(A, B);
    let Z = yB.map({}, yB.isSerializableHeaderValue, {
      [J$1]: A[W$1]
    });
    Q.bp("/federation/credentials");
    let G = yB.map({
      [_t9]: [, yB.expectNonNull(A[kt9], "roleName")],
      [xmA]: [, yB.expectNonNull(A[_mA], "accountId")]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_GetRoleCredentialsCommand");
  var wt9 = _6(async (A, B) => {
    let Q = aR.requestBuilder(A, B);
    let Z = yB.map({}, yB.isSerializableHeaderValue, {
      [J$1]: A[W$1]
    });
    Q.bp("/assignment/roles");
    let G = yB.map({
      [hmA]: [, A[fmA]],
      [bmA]: [() => A.maxResults !== undefined, () => A[vmA].toString()],
      [xmA]: [, yB.expectNonNull(A[_mA], "accountId")]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_ListAccountRolesCommand");
  var qt9 = _6(async (A, B) => {
    let Q = aR.requestBuilder(A, B);
    let Z = yB.map({}, yB.isSerializableHeaderValue, {
      [J$1]: A[W$1]
    });
    Q.bp("/assignment/accounts");
    let G = yB.map({
      [hmA]: [, A[fmA]],
      [bmA]: [() => A.maxResults !== undefined, () => A[vmA].toString()]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_ListAccountsCommand");
  var Nt9 = _6(async (A, B) => {
    let Q = aR.requestBuilder(A, B);
    let Z = yB.map({}, yB.isSerializableHeaderValue, {
      [J$1]: A[W$1]
    });
    Q.bp("/logout");
    let G;
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_LogoutCommand");
  var Lt9 = _6(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return I$1(A, B);
    }
    let Q = yB.map({
      $metadata: Hk(A)
    });
    let Z = yB.expectNonNull(yB.expectObject(await T41.parseJsonBody(A.body, B)), "body");
    let G = yB.take(Z, {
      roleCredentials: yB._json
    });
    Object.assign(Q, G);
    return Q;
  }, "de_GetRoleCredentialsCommand");
  var Mt9 = _6(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return I$1(A, B);
    }
    let Q = yB.map({
      $metadata: Hk(A)
    });
    let Z = yB.expectNonNull(yB.expectObject(await T41.parseJsonBody(A.body, B)), "body");
    let G = yB.take(Z, {
      nextToken: yB.expectString,
      roleList: yB._json
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ListAccountRolesCommand");
  var Ot9 = _6(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return I$1(A, B);
    }
    let Q = yB.map({
      $metadata: Hk(A)
    });
    let Z = yB.expectNonNull(yB.expectObject(await T41.parseJsonBody(A.body, B)), "body");
    let G = yB.take(Z, {
      accountList: yB._json,
      nextToken: yB.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ListAccountsCommand");
  var Rt9 = _6(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return I$1(A, B);
    }
    let Q = yB.map({
      $metadata: Hk(A)
    });
    await yB.collectBody(A.body, B);
    return Q;
  }, "de_LogoutCommand");
  var I$1 = _6(async (A, B) => {
    let Q = {
      ...A,
      body: await T41.parseJsonErrorBody(A.body, B)
    };
    let Z = T41.loadRestJsonErrorCode(A, Q.body);
    switch (Z) {
      case "InvalidRequestException":
      case "com.amazonaws.sso#InvalidRequestException":
        throw await Pt9(Q, B);
      case "ResourceNotFoundException":
      case "com.amazonaws.sso#ResourceNotFoundException":
        throw await St9(Q, B);
      case "TooManyRequestsException":
      case "com.amazonaws.sso#TooManyRequestsException":
        throw await jt9(Q, B);
      case "UnauthorizedException":
      case "com.amazonaws.sso#UnauthorizedException":
        throw await yt9(Q, B);
      default:
        let G = Q.body;
        return Tt9({
          output: A,
          parsedBody: G,
          errorCode: Z
        });
    }
  }, "de_CommandError");
  var Tt9 = yB.withBaseException(Wa);
  var Pt9 = _6(async (A, B) => {
    let Q = yB.map({});
    let Z = A.body;
    let G = yB.take(Z, {
      message: yB.expectString
    });
    Object.assign(Q, G);
    let Y = new LmA({
      $metadata: Hk(A),
      ...Q
    });
    return yB.decorateServiceException(Y, A.body);
  }, "de_InvalidRequestExceptionRes");
  var St9 = _6(async (A, B) => {
    let Q = yB.map({});
    let Z = A.body;
    let G = yB.take(Z, {
      message: yB.expectString
    });
    Object.assign(Q, G);
    let Y = new MmA({
      $metadata: Hk(A),
      ...Q
    });
    return yB.decorateServiceException(Y, A.body);
  }, "de_ResourceNotFoundExceptionRes");
  var jt9 = _6(async (A, B) => {
    let Q = yB.map({});
    let Z = A.body;
    let G = yB.take(Z, {
      message: yB.expectString
    });
    Object.assign(Q, G);
    let Y = new OmA({
      $metadata: Hk(A),
      ...Q
    });
    return yB.decorateServiceException(Y, A.body);
  }, "de_TooManyRequestsExceptionRes");
  var yt9 = _6(async (A, B) => {
    let Q = yB.map({});
    let Z = A.body;
    let G = yB.take(Z, {
      message: yB.expectString
    });
    Object.assign(Q, G);
    let Y = new RmA({
      $metadata: Hk(A),
      ...Q
    });
    return yB.decorateServiceException(Y, A.body);
  }, "de_UnauthorizedExceptionRes");
  var Hk = _6(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var _mA = "accountId";
  var W$1 = "accessToken";
  var xmA = "account_id";
  var vmA = "maxResults";
  var bmA = "max_result";
  var fmA = "nextToken";
  var hmA = "next_token";
  var kt9 = "roleName";
  var _t9 = "role_name";
  var J$1 = "x-amz-sso_bearer_token";
  var gmA = class extends yB.Command.classBuilder().ep(Z$1).m(function (A, B, Q, Z) {
    return [Y$1.getSerdePlugin(Q, this.serialize, this.deserialize), P41.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("SWBPortalService", "GetRoleCredentials", {}).n("SSOClient", "GetRoleCredentialsCommand").f(TmA, SmA).ser($t9).de(Lt9).build() {
    static {
      _6(this, "GetRoleCredentialsCommand");
    }
  };
  var m20 = class extends yB.Command.classBuilder().ep(Z$1).m(function (A, B, Q, Z) {
    return [Y$1.getSerdePlugin(Q, this.serialize, this.deserialize), P41.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("SWBPortalService", "ListAccountRoles", {}).n("SSOClient", "ListAccountRolesCommand").f(jmA, undefined).ser(wt9).de(Mt9).build() {
    static {
      _6(this, "ListAccountRolesCommand");
    }
  };
  var d20 = class extends yB.Command.classBuilder().ep(Z$1).m(function (A, B, Q, Z) {
    return [Y$1.getSerdePlugin(Q, this.serialize, this.deserialize), P41.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("SWBPortalService", "ListAccounts", {}).n("SSOClient", "ListAccountsCommand").f(ymA, undefined).ser(qt9).de(Ot9).build() {
    static {
      _6(this, "ListAccountsCommand");
    }
  };
  var umA = class extends yB.Command.classBuilder().ep(Z$1).m(function (A, B, Q, Z) {
    return [Y$1.getSerdePlugin(Q, this.serialize, this.deserialize), P41.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("SWBPortalService", "Logout", {}).n("SSOClient", "LogoutCommand").f(kmA, undefined).ser(Nt9).de(Rt9).build() {
    static {
      _6(this, "LogoutCommand");
    }
  };
  var xt9 = {
    GetRoleCredentialsCommand: gmA,
    ListAccountRolesCommand: m20,
    ListAccountsCommand: d20,
    LogoutCommand: umA
  };
  var mmA = class extends G$1 {
    static {
      _6(this, "SSO");
    }
  };
  yB.createAggregatedClient(xt9, mmA);
  var vt9 = aR.createPaginator(G$1, m20, "nextToken", "nextToken", "maxResults");
  var bt9 = aR.createPaginator(G$1, d20, "nextToken", "nextToken", "maxResults");
}