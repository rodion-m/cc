(gO8, KJ2) => {
  var {
    defineProperty: VL1,
    getOwnPropertyDescriptor: fP4,
    getOwnPropertyNames: hP4
  } = Object;
  var gP4 = Object.prototype.hasOwnProperty;
  var f6 = (A, B) => VL1(A, "name", {
    value: B,
    configurable: true
  });
  var uP4 = (A, B) => {
    for (var Q in B) {
      VL1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var mP4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of hP4(B)) {
        if (!gP4.call(A, G) && G !== Q) {
          VL1(A, G, {
            get: () => B[G],
            enumerable: !(Z = fP4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var dP4 = A => mP4(VL1({}, "__esModule", {
    value: true
  }), A);
  var iW2 = {};
  uP4(iW2, {
    GetRoleCredentialsCommand: () => XJ2,
    GetRoleCredentialsRequestFilterSensitiveLog: () => oW2,
    GetRoleCredentialsResponseFilterSensitiveLog: () => eW2,
    InvalidRequestException: () => nW2,
    ListAccountRolesCommand: () => a70,
    ListAccountRolesRequestFilterSensitiveLog: () => AJ2,
    ListAccountsCommand: () => s70,
    ListAccountsRequestFilterSensitiveLog: () => BJ2,
    LogoutCommand: () => FJ2,
    LogoutRequestFilterSensitiveLog: () => QJ2,
    ResourceNotFoundException: () => aW2,
    RoleCredentialsFilterSensitiveLog: () => tW2,
    SSO: () => VJ2,
    SSOClient: () => HL1,
    SSOServiceException: () => Nr,
    TooManyRequestsException: () => sW2,
    UnauthorizedException: () => rW2,
    __Client: () => _B.Client,
    paginateListAccountRoles: () => zS4,
    paginateListAccounts: () => DS4
  });
  KJ2.exports = dP4(iW2);
  var uW2 = N51();
  var cP4 = L51();
  var lP4 = M51();
  var mW2 = Er();
  var pP4 = $4();
  var fT = zB();
  var iP4 = aY();
  var x51 = y6();
  var dW2 = g4();
  var cW2 = c70();
  var nP4 = f6(A => {
    return Object.assign(A, {
      useDualstackEndpoint: A.useDualstackEndpoint ?? false,
      useFipsEndpoint: A.useFipsEndpoint ?? false,
      defaultSigningName: "awsssoportal"
    });
  }, "resolveClientEndpointParameters");
  var KL1 = {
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
  var aP4 = _W2();
  var lW2 = k51();
  var pW2 = pK();
  var _B = K6();
  var sP4 = f6(A => {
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
  var rP4 = f6(A => {
    return {
      httpAuthSchemes: A.httpAuthSchemes(),
      httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
      credentials: A.credentials()
    };
  }, "resolveHttpAuthRuntimeConfig");
  var oP4 = f6((A, B) => {
    let Q = Object.assign(lW2.getAwsRegionExtensionConfiguration(A), _B.getDefaultExtensionConfiguration(A), pW2.getHttpHandlerExtensionConfiguration(A), sP4(A));
    B.forEach(Z => Z.configure(Q));
    return Object.assign(A, lW2.resolveAwsRegionExtensionConfiguration(Q), _B.resolveDefaultRuntimeConfig(Q), pW2.resolveHttpHandlerRuntimeConfig(Q), rP4(Q));
  }, "resolveRuntimeExtensions");
  var HL1 = class extends _B.Client {
    static {
      f6(this, "SSOClient");
    }
    config;
    constructor(...[A]) {
      let B = aP4.getRuntimeConfig(A || {});
      super(B);
      this.initConfig = B;
      let Q = nP4(B);
      let Z = mW2.resolveUserAgentConfig(Q);
      let G = dW2.resolveRetryConfig(Z);
      let Y = pP4.resolveRegionConfig(G);
      let I = uW2.resolveHostHeaderConfig(Y);
      let W = x51.resolveEndpointConfig(I);
      let J = cW2.resolveHttpAuthSchemeConfig(W);
      let X = oP4(J, A?.extensions || []);
      this.config = X;
      this.middlewareStack.use(mW2.getUserAgentPlugin(this.config));
      this.middlewareStack.use(dW2.getRetryPlugin(this.config));
      this.middlewareStack.use(iP4.getContentLengthPlugin(this.config));
      this.middlewareStack.use(uW2.getHostHeaderPlugin(this.config));
      this.middlewareStack.use(cP4.getLoggerPlugin(this.config));
      this.middlewareStack.use(lP4.getRecursionDetectionPlugin(this.config));
      this.middlewareStack.use(fT.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
        httpAuthSchemeParametersProvider: cW2.defaultSSOHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: f6(async F => new fT.DefaultIdentityProviderConfig({
          "aws.auth#sigv4": F.credentials
        }), "identityProviderConfigProvider")
      }));
      this.middlewareStack.use(fT.getHttpSigningPlugin(this.config));
    }
    destroy() {
      super.destroy();
    }
  };
  var zL1 = S7();
  var Nr = class A extends _B.ServiceException {
    static {
      f6(this, "SSOServiceException");
    }
    constructor(B) {
      super(B);
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var nW2 = class A extends Nr {
    static {
      f6(this, "InvalidRequestException");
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
  var aW2 = class A extends Nr {
    static {
      f6(this, "ResourceNotFoundException");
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
  var sW2 = class A extends Nr {
    static {
      f6(this, "TooManyRequestsException");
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
  var rW2 = class A extends Nr {
    static {
      f6(this, "UnauthorizedException");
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
  var oW2 = f6(A => ({
    ...A,
    ...(A.accessToken && {
      accessToken: _B.SENSITIVE_STRING
    })
  }), "GetRoleCredentialsRequestFilterSensitiveLog");
  var tW2 = f6(A => ({
    ...A,
    ...(A.secretAccessKey && {
      secretAccessKey: _B.SENSITIVE_STRING
    }),
    ...(A.sessionToken && {
      sessionToken: _B.SENSITIVE_STRING
    })
  }), "RoleCredentialsFilterSensitiveLog");
  var eW2 = f6(A => ({
    ...A,
    ...(A.roleCredentials && {
      roleCredentials: tW2(A.roleCredentials)
    })
  }), "GetRoleCredentialsResponseFilterSensitiveLog");
  var AJ2 = f6(A => ({
    ...A,
    ...(A.accessToken && {
      accessToken: _B.SENSITIVE_STRING
    })
  }), "ListAccountRolesRequestFilterSensitiveLog");
  var BJ2 = f6(A => ({
    ...A,
    ...(A.accessToken && {
      accessToken: _B.SENSITIVE_STRING
    })
  }), "ListAccountsRequestFilterSensitiveLog");
  var QJ2 = f6(A => ({
    ...A,
    ...(A.accessToken && {
      accessToken: _B.SENSITIVE_STRING
    })
  }), "LogoutRequestFilterSensitiveLog");
  var _51 = kW();
  var tP4 = f6(async (A, B) => {
    let Q = fT.requestBuilder(A, B);
    let Z = _B.map({}, _B.isSerializableHeaderValue, {
      [UL1]: A[CL1]
    });
    Q.bp("/federation/credentials");
    let G = _B.map({
      [KS4]: [, _B.expectNonNull(A[VS4], "roleName")],
      [GJ2]: [, _B.expectNonNull(A[ZJ2], "accountId")]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_GetRoleCredentialsCommand");
  var eP4 = f6(async (A, B) => {
    let Q = fT.requestBuilder(A, B);
    let Z = _B.map({}, _B.isSerializableHeaderValue, {
      [UL1]: A[CL1]
    });
    Q.bp("/assignment/roles");
    let G = _B.map({
      [JJ2]: [, A[WJ2]],
      [IJ2]: [() => A.maxResults !== undefined, () => A[YJ2].toString()],
      [GJ2]: [, _B.expectNonNull(A[ZJ2], "accountId")]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_ListAccountRolesCommand");
  var AS4 = f6(async (A, B) => {
    let Q = fT.requestBuilder(A, B);
    let Z = _B.map({}, _B.isSerializableHeaderValue, {
      [UL1]: A[CL1]
    });
    Q.bp("/assignment/accounts");
    let G = _B.map({
      [JJ2]: [, A[WJ2]],
      [IJ2]: [() => A.maxResults !== undefined, () => A[YJ2].toString()]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_ListAccountsCommand");
  var BS4 = f6(async (A, B) => {
    let Q = fT.requestBuilder(A, B);
    let Z = _B.map({}, _B.isSerializableHeaderValue, {
      [UL1]: A[CL1]
    });
    Q.bp("/logout");
    let G;
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_LogoutCommand");
  var QS4 = f6(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return DL1(A, B);
    }
    let Q = _B.map({
      $metadata: Q_(A)
    });
    let Z = _B.expectNonNull(_B.expectObject(await _51.parseJsonBody(A.body, B)), "body");
    let G = _B.take(Z, {
      roleCredentials: _B._json
    });
    Object.assign(Q, G);
    return Q;
  }, "de_GetRoleCredentialsCommand");
  var ZS4 = f6(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return DL1(A, B);
    }
    let Q = _B.map({
      $metadata: Q_(A)
    });
    let Z = _B.expectNonNull(_B.expectObject(await _51.parseJsonBody(A.body, B)), "body");
    let G = _B.take(Z, {
      nextToken: _B.expectString,
      roleList: _B._json
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ListAccountRolesCommand");
  var GS4 = f6(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return DL1(A, B);
    }
    let Q = _B.map({
      $metadata: Q_(A)
    });
    let Z = _B.expectNonNull(_B.expectObject(await _51.parseJsonBody(A.body, B)), "body");
    let G = _B.take(Z, {
      accountList: _B._json,
      nextToken: _B.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ListAccountsCommand");
  var YS4 = f6(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return DL1(A, B);
    }
    let Q = _B.map({
      $metadata: Q_(A)
    });
    await _B.collectBody(A.body, B);
    return Q;
  }, "de_LogoutCommand");
  var DL1 = f6(async (A, B) => {
    let Q = {
      ...A,
      body: await _51.parseJsonErrorBody(A.body, B)
    };
    let Z = _51.loadRestJsonErrorCode(A, Q.body);
    switch (Z) {
      case "InvalidRequestException":
      case "com.amazonaws.sso#InvalidRequestException":
        throw await WS4(Q, B);
      case "ResourceNotFoundException":
      case "com.amazonaws.sso#ResourceNotFoundException":
        throw await JS4(Q, B);
      case "TooManyRequestsException":
      case "com.amazonaws.sso#TooManyRequestsException":
        throw await XS4(Q, B);
      case "UnauthorizedException":
      case "com.amazonaws.sso#UnauthorizedException":
        throw await FS4(Q, B);
      default:
        let G = Q.body;
        return IS4({
          output: A,
          parsedBody: G,
          errorCode: Z
        });
    }
  }, "de_CommandError");
  var IS4 = _B.withBaseException(Nr);
  var WS4 = f6(async (A, B) => {
    let Q = _B.map({});
    let Z = A.body;
    let G = _B.take(Z, {
      message: _B.expectString
    });
    Object.assign(Q, G);
    let Y = new nW2({
      $metadata: Q_(A),
      ...Q
    });
    return _B.decorateServiceException(Y, A.body);
  }, "de_InvalidRequestExceptionRes");
  var JS4 = f6(async (A, B) => {
    let Q = _B.map({});
    let Z = A.body;
    let G = _B.take(Z, {
      message: _B.expectString
    });
    Object.assign(Q, G);
    let Y = new aW2({
      $metadata: Q_(A),
      ...Q
    });
    return _B.decorateServiceException(Y, A.body);
  }, "de_ResourceNotFoundExceptionRes");
  var XS4 = f6(async (A, B) => {
    let Q = _B.map({});
    let Z = A.body;
    let G = _B.take(Z, {
      message: _B.expectString
    });
    Object.assign(Q, G);
    let Y = new sW2({
      $metadata: Q_(A),
      ...Q
    });
    return _B.decorateServiceException(Y, A.body);
  }, "de_TooManyRequestsExceptionRes");
  var FS4 = f6(async (A, B) => {
    let Q = _B.map({});
    let Z = A.body;
    let G = _B.take(Z, {
      message: _B.expectString
    });
    Object.assign(Q, G);
    let Y = new rW2({
      $metadata: Q_(A),
      ...Q
    });
    return _B.decorateServiceException(Y, A.body);
  }, "de_UnauthorizedExceptionRes");
  var Q_ = f6(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var ZJ2 = "accountId";
  var CL1 = "accessToken";
  var GJ2 = "account_id";
  var YJ2 = "maxResults";
  var IJ2 = "max_result";
  var WJ2 = "nextToken";
  var JJ2 = "next_token";
  var VS4 = "roleName";
  var KS4 = "role_name";
  var UL1 = "x-amz-sso_bearer_token";
  var XJ2 = class extends _B.Command.classBuilder().ep(KL1).m(function (A, B, Q, Z) {
    return [zL1.getSerdePlugin(Q, this.serialize, this.deserialize), x51.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("SWBPortalService", "GetRoleCredentials", {}).n("SSOClient", "GetRoleCredentialsCommand").f(oW2, eW2).ser(tP4).de(QS4).build() {
    static {
      f6(this, "GetRoleCredentialsCommand");
    }
  };
  var a70 = class extends _B.Command.classBuilder().ep(KL1).m(function (A, B, Q, Z) {
    return [zL1.getSerdePlugin(Q, this.serialize, this.deserialize), x51.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("SWBPortalService", "ListAccountRoles", {}).n("SSOClient", "ListAccountRolesCommand").f(AJ2, undefined).ser(eP4).de(ZS4).build() {
    static {
      f6(this, "ListAccountRolesCommand");
    }
  };
  var s70 = class extends _B.Command.classBuilder().ep(KL1).m(function (A, B, Q, Z) {
    return [zL1.getSerdePlugin(Q, this.serialize, this.deserialize), x51.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("SWBPortalService", "ListAccounts", {}).n("SSOClient", "ListAccountsCommand").f(BJ2, undefined).ser(AS4).de(GS4).build() {
    static {
      f6(this, "ListAccountsCommand");
    }
  };
  var FJ2 = class extends _B.Command.classBuilder().ep(KL1).m(function (A, B, Q, Z) {
    return [zL1.getSerdePlugin(Q, this.serialize, this.deserialize), x51.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("SWBPortalService", "Logout", {}).n("SSOClient", "LogoutCommand").f(QJ2, undefined).ser(BS4).de(YS4).build() {
    static {
      f6(this, "LogoutCommand");
    }
  };
  var HS4 = {
    GetRoleCredentialsCommand: XJ2,
    ListAccountRolesCommand: a70,
    ListAccountsCommand: s70,
    LogoutCommand: FJ2
  };
  var VJ2 = class extends HL1 {
    static {
      f6(this, "SSO");
    }
  };
  _B.createAggregatedClient(HS4, VJ2);
  var zS4 = fT.createPaginator(HL1, a70, "nextToken", "nextToken", "maxResults");
  var DS4 = fT.createPaginator(HL1, s70, "nextToken", "nextToken", "maxResults");
}