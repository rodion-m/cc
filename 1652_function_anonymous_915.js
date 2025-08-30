(tH8, MRA) => {
  var {
    defineProperty: UU1,
    getOwnPropertyDescriptor: sS9,
    getOwnPropertyNames: rS9
  } = Object;
  var oS9 = Object.prototype.hasOwnProperty;
  var k6 = (A, B) => UU1(A, "name", {
    value: B,
    configurable: true
  });
  var tS9 = (A, B) => {
    for (var Q in B) {
      UU1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var eS9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of rS9(B)) {
        if (!oS9.call(A, G) && G !== Q) {
          UU1(A, G, {
            get: () => B[G],
            enumerable: !(Z = sS9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Aj9 = A => eS9(UU1({}, "__esModule", {
    value: true
  }), A);
  var GRA = {};
  tS9(GRA, {
    GetRoleCredentialsCommand: () => qRA,
    GetRoleCredentialsRequestFilterSensitiveLog: () => XRA,
    GetRoleCredentialsResponseFilterSensitiveLog: () => VRA,
    InvalidRequestException: () => YRA,
    ListAccountRolesCommand: () => L10,
    ListAccountRolesRequestFilterSensitiveLog: () => KRA,
    ListAccountsCommand: () => M10,
    ListAccountsRequestFilterSensitiveLog: () => HRA,
    LogoutCommand: () => NRA,
    LogoutRequestFilterSensitiveLog: () => zRA,
    ResourceNotFoundException: () => IRA,
    RoleCredentialsFilterSensitiveLog: () => FRA,
    SSO: () => LRA,
    SSOClient: () => $U1,
    SSOServiceException: () => Ln,
    TooManyRequestsException: () => WRA,
    UnauthorizedException: () => JRA,
    __Client: () => TB.Client,
    paginateListAccountRoles: () => Rj9,
    paginateListAccounts: () => Tj9
  });
  MRA.exports = Aj9(GRA);
  var tOA = H91();
  var Bj9 = z91();
  var Qj9 = D91();
  var eOA = Dn();
  var Zj9 = $4();
  var uR = zB();
  var Gj9 = aY();
  var n91 = y6();
  var ARA = g4();
  var BRA = D10();
  var Yj9 = k6(A => {
    return Object.assign(A, {
      useDualstackEndpoint: A.useDualstackEndpoint ?? false,
      useFipsEndpoint: A.useFipsEndpoint ?? false,
      defaultSigningName: "awsssoportal"
    });
  }, "resolveClientEndpointParameters");
  var EU1 = {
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
  var Ij9 = pOA();
  var QRA = p91();
  var ZRA = jK();
  var TB = V6();
  var Wj9 = k6(A => {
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
  var Jj9 = k6(A => {
    return {
      httpAuthSchemes: A.httpAuthSchemes(),
      httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
      credentials: A.credentials()
    };
  }, "resolveHttpAuthRuntimeConfig");
  var Xj9 = k6((A, B) => {
    let Q = Object.assign(QRA.getAwsRegionExtensionConfiguration(A), TB.getDefaultExtensionConfiguration(A), ZRA.getHttpHandlerExtensionConfiguration(A), Wj9(A));
    B.forEach(Z => Z.configure(Q));
    return Object.assign(A, QRA.resolveAwsRegionExtensionConfiguration(Q), TB.resolveDefaultRuntimeConfig(Q), ZRA.resolveHttpHandlerRuntimeConfig(Q), Jj9(Q));
  }, "resolveRuntimeExtensions");
  var $U1 = class extends TB.Client {
    static {
      k6(this, "SSOClient");
    }
    config;
    constructor(...[A]) {
      let B = Ij9.getRuntimeConfig(A || {});
      super(B);
      this.initConfig = B;
      let Q = Yj9(B);
      let Z = eOA.resolveUserAgentConfig(Q);
      let G = ARA.resolveRetryConfig(Z);
      let Y = Zj9.resolveRegionConfig(G);
      let I = tOA.resolveHostHeaderConfig(Y);
      let W = n91.resolveEndpointConfig(I);
      let J = BRA.resolveHttpAuthSchemeConfig(W);
      let X = Xj9(J, A?.extensions || []);
      this.config = X;
      this.middlewareStack.use(eOA.getUserAgentPlugin(this.config));
      this.middlewareStack.use(ARA.getRetryPlugin(this.config));
      this.middlewareStack.use(Gj9.getContentLengthPlugin(this.config));
      this.middlewareStack.use(tOA.getHostHeaderPlugin(this.config));
      this.middlewareStack.use(Bj9.getLoggerPlugin(this.config));
      this.middlewareStack.use(Qj9.getRecursionDetectionPlugin(this.config));
      this.middlewareStack.use(uR.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
        httpAuthSchemeParametersProvider: BRA.defaultSSOHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: k6(async F => new uR.DefaultIdentityProviderConfig({
          "aws.auth#sigv4": F.credentials
        }), "identityProviderConfigProvider")
      }));
      this.middlewareStack.use(uR.getHttpSigningPlugin(this.config));
    }
    destroy() {
      super.destroy();
    }
  };
  var wU1 = S7();
  var Ln = class A extends TB.ServiceException {
    static {
      k6(this, "SSOServiceException");
    }
    constructor(B) {
      super(B);
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var YRA = class A extends Ln {
    static {
      k6(this, "InvalidRequestException");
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
  var IRA = class A extends Ln {
    static {
      k6(this, "ResourceNotFoundException");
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
  var WRA = class A extends Ln {
    static {
      k6(this, "TooManyRequestsException");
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
  var JRA = class A extends Ln {
    static {
      k6(this, "UnauthorizedException");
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
  var XRA = k6(A => ({
    ...A,
    ...(A.accessToken && {
      accessToken: TB.SENSITIVE_STRING
    })
  }), "GetRoleCredentialsRequestFilterSensitiveLog");
  var FRA = k6(A => ({
    ...A,
    ...(A.secretAccessKey && {
      secretAccessKey: TB.SENSITIVE_STRING
    }),
    ...(A.sessionToken && {
      sessionToken: TB.SENSITIVE_STRING
    })
  }), "RoleCredentialsFilterSensitiveLog");
  var VRA = k6(A => ({
    ...A,
    ...(A.roleCredentials && {
      roleCredentials: FRA(A.roleCredentials)
    })
  }), "GetRoleCredentialsResponseFilterSensitiveLog");
  var KRA = k6(A => ({
    ...A,
    ...(A.accessToken && {
      accessToken: TB.SENSITIVE_STRING
    })
  }), "ListAccountRolesRequestFilterSensitiveLog");
  var HRA = k6(A => ({
    ...A,
    ...(A.accessToken && {
      accessToken: TB.SENSITIVE_STRING
    })
  }), "ListAccountsRequestFilterSensitiveLog");
  var zRA = k6(A => ({
    ...A,
    ...(A.accessToken && {
      accessToken: TB.SENSITIVE_STRING
    })
  }), "LogoutRequestFilterSensitiveLog");
  var i91 = MW();
  var Fj9 = k6(async (A, B) => {
    let Q = uR.requestBuilder(A, B);
    let Z = TB.map({}, TB.isSerializableHeaderValue, {
      [LU1]: A[NU1]
    });
    Q.bp("/federation/credentials");
    let G = TB.map({
      [Mj9]: [, TB.expectNonNull(A[Lj9], "roleName")],
      [CRA]: [, TB.expectNonNull(A[DRA], "accountId")]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_GetRoleCredentialsCommand");
  var Vj9 = k6(async (A, B) => {
    let Q = uR.requestBuilder(A, B);
    let Z = TB.map({}, TB.isSerializableHeaderValue, {
      [LU1]: A[NU1]
    });
    Q.bp("/assignment/roles");
    let G = TB.map({
      [wRA]: [, A[$RA]],
      [ERA]: [() => A.maxResults !== undefined, () => A[URA].toString()],
      [CRA]: [, TB.expectNonNull(A[DRA], "accountId")]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_ListAccountRolesCommand");
  var Kj9 = k6(async (A, B) => {
    let Q = uR.requestBuilder(A, B);
    let Z = TB.map({}, TB.isSerializableHeaderValue, {
      [LU1]: A[NU1]
    });
    Q.bp("/assignment/accounts");
    let G = TB.map({
      [wRA]: [, A[$RA]],
      [ERA]: [() => A.maxResults !== undefined, () => A[URA].toString()]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_ListAccountsCommand");
  var Hj9 = k6(async (A, B) => {
    let Q = uR.requestBuilder(A, B);
    let Z = TB.map({}, TB.isSerializableHeaderValue, {
      [LU1]: A[NU1]
    });
    Q.bp("/logout");
    let G;
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_LogoutCommand");
  var zj9 = k6(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return qU1(A, B);
    }
    let Q = TB.map({
      $metadata: Bk(A)
    });
    let Z = TB.expectNonNull(TB.expectObject(await i91.parseJsonBody(A.body, B)), "body");
    let G = TB.take(Z, {
      roleCredentials: TB._json
    });
    Object.assign(Q, G);
    return Q;
  }, "de_GetRoleCredentialsCommand");
  var Dj9 = k6(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return qU1(A, B);
    }
    let Q = TB.map({
      $metadata: Bk(A)
    });
    let Z = TB.expectNonNull(TB.expectObject(await i91.parseJsonBody(A.body, B)), "body");
    let G = TB.take(Z, {
      nextToken: TB.expectString,
      roleList: TB._json
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ListAccountRolesCommand");
  var Cj9 = k6(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return qU1(A, B);
    }
    let Q = TB.map({
      $metadata: Bk(A)
    });
    let Z = TB.expectNonNull(TB.expectObject(await i91.parseJsonBody(A.body, B)), "body");
    let G = TB.take(Z, {
      accountList: TB._json,
      nextToken: TB.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ListAccountsCommand");
  var Uj9 = k6(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return qU1(A, B);
    }
    let Q = TB.map({
      $metadata: Bk(A)
    });
    await TB.collectBody(A.body, B);
    return Q;
  }, "de_LogoutCommand");
  var qU1 = k6(async (A, B) => {
    let Q = {
      ...A,
      body: await i91.parseJsonErrorBody(A.body, B)
    };
    let Z = i91.loadRestJsonErrorCode(A, Q.body);
    switch (Z) {
      case "InvalidRequestException":
      case "com.amazonaws.sso#InvalidRequestException":
        throw await $j9(Q, B);
      case "ResourceNotFoundException":
      case "com.amazonaws.sso#ResourceNotFoundException":
        throw await wj9(Q, B);
      case "TooManyRequestsException":
      case "com.amazonaws.sso#TooManyRequestsException":
        throw await qj9(Q, B);
      case "UnauthorizedException":
      case "com.amazonaws.sso#UnauthorizedException":
        throw await Nj9(Q, B);
      default:
        let G = Q.body;
        return Ej9({
          output: A,
          parsedBody: G,
          errorCode: Z
        });
    }
  }, "de_CommandError");
  var Ej9 = TB.withBaseException(Ln);
  var $j9 = k6(async (A, B) => {
    let Q = TB.map({});
    let Z = A.body;
    let G = TB.take(Z, {
      message: TB.expectString
    });
    Object.assign(Q, G);
    let Y = new YRA({
      $metadata: Bk(A),
      ...Q
    });
    return TB.decorateServiceException(Y, A.body);
  }, "de_InvalidRequestExceptionRes");
  var wj9 = k6(async (A, B) => {
    let Q = TB.map({});
    let Z = A.body;
    let G = TB.take(Z, {
      message: TB.expectString
    });
    Object.assign(Q, G);
    let Y = new IRA({
      $metadata: Bk(A),
      ...Q
    });
    return TB.decorateServiceException(Y, A.body);
  }, "de_ResourceNotFoundExceptionRes");
  var qj9 = k6(async (A, B) => {
    let Q = TB.map({});
    let Z = A.body;
    let G = TB.take(Z, {
      message: TB.expectString
    });
    Object.assign(Q, G);
    let Y = new WRA({
      $metadata: Bk(A),
      ...Q
    });
    return TB.decorateServiceException(Y, A.body);
  }, "de_TooManyRequestsExceptionRes");
  var Nj9 = k6(async (A, B) => {
    let Q = TB.map({});
    let Z = A.body;
    let G = TB.take(Z, {
      message: TB.expectString
    });
    Object.assign(Q, G);
    let Y = new JRA({
      $metadata: Bk(A),
      ...Q
    });
    return TB.decorateServiceException(Y, A.body);
  }, "de_UnauthorizedExceptionRes");
  var Bk = k6(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var DRA = "accountId";
  var NU1 = "accessToken";
  var CRA = "account_id";
  var URA = "maxResults";
  var ERA = "max_result";
  var $RA = "nextToken";
  var wRA = "next_token";
  var Lj9 = "roleName";
  var Mj9 = "role_name";
  var LU1 = "x-amz-sso_bearer_token";
  var qRA = class extends TB.Command.classBuilder().ep(EU1).m(function (A, B, Q, Z) {
    return [wU1.getSerdePlugin(Q, this.serialize, this.deserialize), n91.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("SWBPortalService", "GetRoleCredentials", {}).n("SSOClient", "GetRoleCredentialsCommand").f(XRA, VRA).ser(Fj9).de(zj9).build() {
    static {
      k6(this, "GetRoleCredentialsCommand");
    }
  };
  var L10 = class extends TB.Command.classBuilder().ep(EU1).m(function (A, B, Q, Z) {
    return [wU1.getSerdePlugin(Q, this.serialize, this.deserialize), n91.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("SWBPortalService", "ListAccountRoles", {}).n("SSOClient", "ListAccountRolesCommand").f(KRA, undefined).ser(Vj9).de(Dj9).build() {
    static {
      k6(this, "ListAccountRolesCommand");
    }
  };
  var M10 = class extends TB.Command.classBuilder().ep(EU1).m(function (A, B, Q, Z) {
    return [wU1.getSerdePlugin(Q, this.serialize, this.deserialize), n91.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("SWBPortalService", "ListAccounts", {}).n("SSOClient", "ListAccountsCommand").f(HRA, undefined).ser(Kj9).de(Cj9).build() {
    static {
      k6(this, "ListAccountsCommand");
    }
  };
  var NRA = class extends TB.Command.classBuilder().ep(EU1).m(function (A, B, Q, Z) {
    return [wU1.getSerdePlugin(Q, this.serialize, this.deserialize), n91.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("SWBPortalService", "Logout", {}).n("SSOClient", "LogoutCommand").f(zRA, undefined).ser(Hj9).de(Uj9).build() {
    static {
      k6(this, "LogoutCommand");
    }
  };
  var Oj9 = {
    GetRoleCredentialsCommand: qRA,
    ListAccountRolesCommand: L10,
    ListAccountsCommand: M10,
    LogoutCommand: NRA
  };
  var LRA = class extends $U1 {
    static {
      k6(this, "SSO");
    }
  };
  TB.createAggregatedClient(Oj9, LRA);
  var Rj9 = uR.createPaginator($U1, L10, "nextToken", "nextToken", "maxResults");
  var Tj9 = uR.createPaginator($U1, M10, "nextToken", "nextToken", "maxResults");
}