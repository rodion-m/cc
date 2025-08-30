(PR8, $H2) => {
  var {
    defineProperty: jL1,
    getOwnPropertyDescriptor: Nx4,
    getOwnPropertyNames: Lx4
  } = Object;
  var Mx4 = Object.prototype.hasOwnProperty;
  var CA = (A, B) => jL1(A, "name", {
    value: B,
    configurable: true
  });
  var Ox4 = (A, B) => {
    for (var Q in B) {
      jL1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Rx4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Lx4(B)) {
        if (!Mx4.call(A, G) && G !== Q) {
          jL1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Nx4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Tx4 = A => Rx4(jL1({}, "__esModule", {
    value: true
  }), A);
  var PK2 = {};
  Ox4(PK2, {
    AmbiguousRoleResolutionType: () => fx4,
    CognitoIdentity: () => EH2,
    CognitoIdentityClient: () => JZ0,
    CognitoIdentityServiceException: () => xz,
    ConcurrentModificationException: () => gK2,
    CreateIdentityPoolCommand: () => rK2,
    CredentialsFilterSensitiveLog: () => mK2,
    DeleteIdentitiesCommand: () => oK2,
    DeleteIdentityPoolCommand: () => tK2,
    DescribeIdentityCommand: () => eK2,
    DescribeIdentityPoolCommand: () => AH2,
    DeveloperUserAlreadyRegisteredException: () => hK2,
    ErrorCode: () => hx4,
    ExternalServiceException: () => bK2,
    GetCredentialsForIdentityCommand: () => BH2,
    GetCredentialsForIdentityInputFilterSensitiveLog: () => uK2,
    GetCredentialsForIdentityResponseFilterSensitiveLog: () => dK2,
    GetIdCommand: () => QH2,
    GetIdInputFilterSensitiveLog: () => cK2,
    GetIdentityPoolRolesCommand: () => ZH2,
    GetOpenIdTokenCommand: () => GH2,
    GetOpenIdTokenForDeveloperIdentityCommand: () => YH2,
    GetOpenIdTokenForDeveloperIdentityInputFilterSensitiveLog: () => iK2,
    GetOpenIdTokenForDeveloperIdentityResponseFilterSensitiveLog: () => nK2,
    GetOpenIdTokenInputFilterSensitiveLog: () => lK2,
    GetOpenIdTokenResponseFilterSensitiveLog: () => pK2,
    GetPrincipalTagAttributeMapCommand: () => IH2,
    InternalErrorException: () => SK2,
    InvalidIdentityPoolConfigurationException: () => fK2,
    InvalidParameterException: () => jK2,
    LimitExceededException: () => yK2,
    ListIdentitiesCommand: () => WH2,
    ListIdentityPoolsCommand: () => XZ0,
    ListTagsForResourceCommand: () => JH2,
    LookupDeveloperIdentityCommand: () => XH2,
    MappingRuleMatchType: () => gx4,
    MergeDeveloperIdentitiesCommand: () => FH2,
    NotAuthorizedException: () => kK2,
    ResourceConflictException: () => _K2,
    ResourceNotFoundException: () => vK2,
    RoleMappingType: () => ux4,
    SetIdentityPoolRolesCommand: () => VH2,
    SetPrincipalTagAttributeMapCommand: () => KH2,
    TagResourceCommand: () => HH2,
    TooManyRequestsException: () => xK2,
    UnlinkDeveloperIdentityCommand: () => zH2,
    UnlinkIdentityCommand: () => DH2,
    UnlinkIdentityInputFilterSensitiveLog: () => aK2,
    UntagResourceCommand: () => CH2,
    UpdateIdentityPoolCommand: () => UH2,
    __Client: () => KA.Client,
    paginateListIdentityPools: () => rv4
  });
  $H2.exports = Tx4(PK2);
  var LK2 = N51();
  var Px4 = L51();
  var Sx4 = M51();
  var MK2 = Er();
  var jx4 = $4();
  var SL1 = zB();
  var yx4 = aY();
  var CZ = y6();
  var OK2 = g4();
  var RK2 = f70();
  var kx4 = CA(A => {
    return Object.assign(A, {
      useDualstackEndpoint: A.useDualstackEndpoint ?? false,
      useFipsEndpoint: A.useFipsEndpoint ?? false,
      defaultSigningName: "cognito-identity"
    });
  }, "resolveClientEndpointParameters");
  var nZ = {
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
  var _x4 = NK2();
  var TK2 = k51();
  var WZ0 = pK();
  var KA = K6();
  var xx4 = CA(A => {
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
  var vx4 = CA(A => {
    return {
      httpAuthSchemes: A.httpAuthSchemes(),
      httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
      credentials: A.credentials()
    };
  }, "resolveHttpAuthRuntimeConfig");
  var bx4 = CA((A, B) => {
    let Q = Object.assign(TK2.getAwsRegionExtensionConfiguration(A), KA.getDefaultExtensionConfiguration(A), WZ0.getHttpHandlerExtensionConfiguration(A), xx4(A));
    B.forEach(Z => Z.configure(Q));
    return Object.assign(A, TK2.resolveAwsRegionExtensionConfiguration(Q), KA.resolveDefaultRuntimeConfig(Q), WZ0.resolveHttpHandlerRuntimeConfig(Q), vx4(Q));
  }, "resolveRuntimeExtensions");
  var JZ0 = class extends KA.Client {
    static {
      CA(this, "CognitoIdentityClient");
    }
    config;
    constructor(...[A]) {
      let B = _x4.getRuntimeConfig(A || {});
      super(B);
      this.initConfig = B;
      let Q = kx4(B);
      let Z = MK2.resolveUserAgentConfig(Q);
      let G = OK2.resolveRetryConfig(Z);
      let Y = jx4.resolveRegionConfig(G);
      let I = LK2.resolveHostHeaderConfig(Y);
      let W = CZ.resolveEndpointConfig(I);
      let J = RK2.resolveHttpAuthSchemeConfig(W);
      let X = bx4(J, A?.extensions || []);
      this.config = X;
      this.middlewareStack.use(MK2.getUserAgentPlugin(this.config));
      this.middlewareStack.use(OK2.getRetryPlugin(this.config));
      this.middlewareStack.use(yx4.getContentLengthPlugin(this.config));
      this.middlewareStack.use(LK2.getHostHeaderPlugin(this.config));
      this.middlewareStack.use(Px4.getLoggerPlugin(this.config));
      this.middlewareStack.use(Sx4.getRecursionDetectionPlugin(this.config));
      this.middlewareStack.use(SL1.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
        httpAuthSchemeParametersProvider: RK2.defaultCognitoIdentityHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: CA(async F => new SL1.DefaultIdentityProviderConfig({
          "aws.auth#sigv4": F.credentials
        }), "identityProviderConfigProvider")
      }));
      this.middlewareStack.use(SL1.getHttpSigningPlugin(this.config));
    }
    destroy() {
      super.destroy();
    }
  };
  var aZ = S7();
  var XY = kW();
  var xz = class A extends KA.ServiceException {
    static {
      CA(this, "CognitoIdentityServiceException");
    }
    constructor(B) {
      super(B);
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var fx4 = {
    AUTHENTICATED_ROLE: "AuthenticatedRole",
    DENY: "Deny"
  };
  var SK2 = class A extends xz {
    static {
      CA(this, "InternalErrorException");
    }
    name = "InternalErrorException";
    $fault = "server";
    constructor(B) {
      super({
        name: "InternalErrorException",
        $fault: "server",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var jK2 = class A extends xz {
    static {
      CA(this, "InvalidParameterException");
    }
    name = "InvalidParameterException";
    $fault = "client";
    constructor(B) {
      super({
        name: "InvalidParameterException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var yK2 = class A extends xz {
    static {
      CA(this, "LimitExceededException");
    }
    name = "LimitExceededException";
    $fault = "client";
    constructor(B) {
      super({
        name: "LimitExceededException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var kK2 = class A extends xz {
    static {
      CA(this, "NotAuthorizedException");
    }
    name = "NotAuthorizedException";
    $fault = "client";
    constructor(B) {
      super({
        name: "NotAuthorizedException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var _K2 = class A extends xz {
    static {
      CA(this, "ResourceConflictException");
    }
    name = "ResourceConflictException";
    $fault = "client";
    constructor(B) {
      super({
        name: "ResourceConflictException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var xK2 = class A extends xz {
    static {
      CA(this, "TooManyRequestsException");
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
  var hx4 = {
    ACCESS_DENIED: "AccessDenied",
    INTERNAL_SERVER_ERROR: "InternalServerError"
  };
  var vK2 = class A extends xz {
    static {
      CA(this, "ResourceNotFoundException");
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
  var bK2 = class A extends xz {
    static {
      CA(this, "ExternalServiceException");
    }
    name = "ExternalServiceException";
    $fault = "client";
    constructor(B) {
      super({
        name: "ExternalServiceException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var fK2 = class A extends xz {
    static {
      CA(this, "InvalidIdentityPoolConfigurationException");
    }
    name = "InvalidIdentityPoolConfigurationException";
    $fault = "client";
    constructor(B) {
      super({
        name: "InvalidIdentityPoolConfigurationException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var gx4 = {
    CONTAINS: "Contains",
    EQUALS: "Equals",
    NOT_EQUAL: "NotEqual",
    STARTS_WITH: "StartsWith"
  };
  var ux4 = {
    RULES: "Rules",
    TOKEN: "Token"
  };
  var hK2 = class A extends xz {
    static {
      CA(this, "DeveloperUserAlreadyRegisteredException");
    }
    name = "DeveloperUserAlreadyRegisteredException";
    $fault = "client";
    constructor(B) {
      super({
        name: "DeveloperUserAlreadyRegisteredException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var gK2 = class A extends xz {
    static {
      CA(this, "ConcurrentModificationException");
    }
    name = "ConcurrentModificationException";
    $fault = "client";
    constructor(B) {
      super({
        name: "ConcurrentModificationException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var uK2 = CA(A => ({
    ...A,
    ...(A.Logins && {
      Logins: KA.SENSITIVE_STRING
    })
  }), "GetCredentialsForIdentityInputFilterSensitiveLog");
  var mK2 = CA(A => ({
    ...A,
    ...(A.SecretKey && {
      SecretKey: KA.SENSITIVE_STRING
    })
  }), "CredentialsFilterSensitiveLog");
  var dK2 = CA(A => ({
    ...A,
    ...(A.Credentials && {
      Credentials: mK2(A.Credentials)
    })
  }), "GetCredentialsForIdentityResponseFilterSensitiveLog");
  var cK2 = CA(A => ({
    ...A,
    ...(A.Logins && {
      Logins: KA.SENSITIVE_STRING
    })
  }), "GetIdInputFilterSensitiveLog");
  var lK2 = CA(A => ({
    ...A,
    ...(A.Logins && {
      Logins: KA.SENSITIVE_STRING
    })
  }), "GetOpenIdTokenInputFilterSensitiveLog");
  var pK2 = CA(A => ({
    ...A,
    ...(A.Token && {
      Token: KA.SENSITIVE_STRING
    })
  }), "GetOpenIdTokenResponseFilterSensitiveLog");
  var iK2 = CA(A => ({
    ...A,
    ...(A.Logins && {
      Logins: KA.SENSITIVE_STRING
    })
  }), "GetOpenIdTokenForDeveloperIdentityInputFilterSensitiveLog");
  var nK2 = CA(A => ({
    ...A,
    ...(A.Token && {
      Token: KA.SENSITIVE_STRING
    })
  }), "GetOpenIdTokenForDeveloperIdentityResponseFilterSensitiveLog");
  var aK2 = CA(A => ({
    ...A,
    ...(A.Logins && {
      Logins: KA.SENSITIVE_STRING
    })
  }), "UnlinkIdentityInputFilterSensitiveLog");
  var mx4 = CA(async (A, B) => {
    let Q = UZ("CreateIdentityPool");
    let Z;
    Z = JSON.stringify(KA._json(A));
    return rZ(B, Q, "/", undefined, Z);
  }, "se_CreateIdentityPoolCommand");
  var dx4 = CA(async (A, B) => {
    let Q = UZ("DeleteIdentities");
    let Z;
    Z = JSON.stringify(KA._json(A));
    return rZ(B, Q, "/", undefined, Z);
  }, "se_DeleteIdentitiesCommand");
  var cx4 = CA(async (A, B) => {
    let Q = UZ("DeleteIdentityPool");
    let Z;
    Z = JSON.stringify(KA._json(A));
    return rZ(B, Q, "/", undefined, Z);
  }, "se_DeleteIdentityPoolCommand");
  var lx4 = CA(async (A, B) => {
    let Q = UZ("DescribeIdentity");
    let Z;
    Z = JSON.stringify(KA._json(A));
    return rZ(B, Q, "/", undefined, Z);
  }, "se_DescribeIdentityCommand");
  var px4 = CA(async (A, B) => {
    let Q = UZ("DescribeIdentityPool");
    let Z;
    Z = JSON.stringify(KA._json(A));
    return rZ(B, Q, "/", undefined, Z);
  }, "se_DescribeIdentityPoolCommand");
  var ix4 = CA(async (A, B) => {
    let Q = UZ("GetCredentialsForIdentity");
    let Z;
    Z = JSON.stringify(KA._json(A));
    return rZ(B, Q, "/", undefined, Z);
  }, "se_GetCredentialsForIdentityCommand");
  var nx4 = CA(async (A, B) => {
    let Q = UZ("GetId");
    let Z;
    Z = JSON.stringify(KA._json(A));
    return rZ(B, Q, "/", undefined, Z);
  }, "se_GetIdCommand");
  var ax4 = CA(async (A, B) => {
    let Q = UZ("GetIdentityPoolRoles");
    let Z;
    Z = JSON.stringify(KA._json(A));
    return rZ(B, Q, "/", undefined, Z);
  }, "se_GetIdentityPoolRolesCommand");
  var sx4 = CA(async (A, B) => {
    let Q = UZ("GetOpenIdToken");
    let Z;
    Z = JSON.stringify(KA._json(A));
    return rZ(B, Q, "/", undefined, Z);
  }, "se_GetOpenIdTokenCommand");
  var rx4 = CA(async (A, B) => {
    let Q = UZ("GetOpenIdTokenForDeveloperIdentity");
    let Z;
    Z = JSON.stringify(KA._json(A));
    return rZ(B, Q, "/", undefined, Z);
  }, "se_GetOpenIdTokenForDeveloperIdentityCommand");
  var ox4 = CA(async (A, B) => {
    let Q = UZ("GetPrincipalTagAttributeMap");
    let Z;
    Z = JSON.stringify(KA._json(A));
    return rZ(B, Q, "/", undefined, Z);
  }, "se_GetPrincipalTagAttributeMapCommand");
  var tx4 = CA(async (A, B) => {
    let Q = UZ("ListIdentities");
    let Z;
    Z = JSON.stringify(KA._json(A));
    return rZ(B, Q, "/", undefined, Z);
  }, "se_ListIdentitiesCommand");
  var ex4 = CA(async (A, B) => {
    let Q = UZ("ListIdentityPools");
    let Z;
    Z = JSON.stringify(KA._json(A));
    return rZ(B, Q, "/", undefined, Z);
  }, "se_ListIdentityPoolsCommand");
  var Av4 = CA(async (A, B) => {
    let Q = UZ("ListTagsForResource");
    let Z;
    Z = JSON.stringify(KA._json(A));
    return rZ(B, Q, "/", undefined, Z);
  }, "se_ListTagsForResourceCommand");
  var Bv4 = CA(async (A, B) => {
    let Q = UZ("LookupDeveloperIdentity");
    let Z;
    Z = JSON.stringify(KA._json(A));
    return rZ(B, Q, "/", undefined, Z);
  }, "se_LookupDeveloperIdentityCommand");
  var Qv4 = CA(async (A, B) => {
    let Q = UZ("MergeDeveloperIdentities");
    let Z;
    Z = JSON.stringify(KA._json(A));
    return rZ(B, Q, "/", undefined, Z);
  }, "se_MergeDeveloperIdentitiesCommand");
  var Zv4 = CA(async (A, B) => {
    let Q = UZ("SetIdentityPoolRoles");
    let Z;
    Z = JSON.stringify(KA._json(A));
    return rZ(B, Q, "/", undefined, Z);
  }, "se_SetIdentityPoolRolesCommand");
  var Gv4 = CA(async (A, B) => {
    let Q = UZ("SetPrincipalTagAttributeMap");
    let Z;
    Z = JSON.stringify(KA._json(A));
    return rZ(B, Q, "/", undefined, Z);
  }, "se_SetPrincipalTagAttributeMapCommand");
  var Yv4 = CA(async (A, B) => {
    let Q = UZ("TagResource");
    let Z;
    Z = JSON.stringify(KA._json(A));
    return rZ(B, Q, "/", undefined, Z);
  }, "se_TagResourceCommand");
  var Iv4 = CA(async (A, B) => {
    let Q = UZ("UnlinkDeveloperIdentity");
    let Z;
    Z = JSON.stringify(KA._json(A));
    return rZ(B, Q, "/", undefined, Z);
  }, "se_UnlinkDeveloperIdentityCommand");
  var Wv4 = CA(async (A, B) => {
    let Q = UZ("UnlinkIdentity");
    let Z;
    Z = JSON.stringify(KA._json(A));
    return rZ(B, Q, "/", undefined, Z);
  }, "se_UnlinkIdentityCommand");
  var Jv4 = CA(async (A, B) => {
    let Q = UZ("UntagResource");
    let Z;
    Z = JSON.stringify(KA._json(A));
    return rZ(B, Q, "/", undefined, Z);
  }, "se_UntagResourceCommand");
  var Xv4 = CA(async (A, B) => {
    let Q = UZ("UpdateIdentityPool");
    let Z;
    Z = JSON.stringify(KA._json(A));
    return rZ(B, Q, "/", undefined, Z);
  }, "se_UpdateIdentityPoolCommand");
  var Fv4 = CA(async (A, B) => {
    if (A.statusCode >= 300) {
      return sZ(A, B);
    }
    let Q = await XY.parseJsonBody(A.body, B);
    let Z = {};
    Z = KA._json(Q);
    return {
      $metadata: F5(A),
      ...Z
    };
  }, "de_CreateIdentityPoolCommand");
  var Vv4 = CA(async (A, B) => {
    if (A.statusCode >= 300) {
      return sZ(A, B);
    }
    let Q = await XY.parseJsonBody(A.body, B);
    let Z = {};
    Z = KA._json(Q);
    return {
      $metadata: F5(A),
      ...Z
    };
  }, "de_DeleteIdentitiesCommand");
  var Kv4 = CA(async (A, B) => {
    if (A.statusCode >= 300) {
      return sZ(A, B);
    }
    await KA.collectBody(A.body, B);
    return {
      $metadata: F5(A)
    };
  }, "de_DeleteIdentityPoolCommand");
  var Hv4 = CA(async (A, B) => {
    if (A.statusCode >= 300) {
      return sZ(A, B);
    }
    let Q = await XY.parseJsonBody(A.body, B);
    let Z = {};
    Z = sK2(Q, B);
    return {
      $metadata: F5(A),
      ...Z
    };
  }, "de_DescribeIdentityCommand");
  var zv4 = CA(async (A, B) => {
    if (A.statusCode >= 300) {
      return sZ(A, B);
    }
    let Q = await XY.parseJsonBody(A.body, B);
    let Z = {};
    Z = KA._json(Q);
    return {
      $metadata: F5(A),
      ...Z
    };
  }, "de_DescribeIdentityPoolCommand");
  var Dv4 = CA(async (A, B) => {
    if (A.statusCode >= 300) {
      return sZ(A, B);
    }
    let Q = await XY.parseJsonBody(A.body, B);
    let Z = {};
    Z = pv4(Q, B);
    return {
      $metadata: F5(A),
      ...Z
    };
  }, "de_GetCredentialsForIdentityCommand");
  var Cv4 = CA(async (A, B) => {
    if (A.statusCode >= 300) {
      return sZ(A, B);
    }
    let Q = await XY.parseJsonBody(A.body, B);
    let Z = {};
    Z = KA._json(Q);
    return {
      $metadata: F5(A),
      ...Z
    };
  }, "de_GetIdCommand");
  var Uv4 = CA(async (A, B) => {
    if (A.statusCode >= 300) {
      return sZ(A, B);
    }
    let Q = await XY.parseJsonBody(A.body, B);
    let Z = {};
    Z = KA._json(Q);
    return {
      $metadata: F5(A),
      ...Z
    };
  }, "de_GetIdentityPoolRolesCommand");
  var Ev4 = CA(async (A, B) => {
    if (A.statusCode >= 300) {
      return sZ(A, B);
    }
    let Q = await XY.parseJsonBody(A.body, B);
    let Z = {};
    Z = KA._json(Q);
    return {
      $metadata: F5(A),
      ...Z
    };
  }, "de_GetOpenIdTokenCommand");
  var $v4 = CA(async (A, B) => {
    if (A.statusCode >= 300) {
      return sZ(A, B);
    }
    let Q = await XY.parseJsonBody(A.body, B);
    let Z = {};
    Z = KA._json(Q);
    return {
      $metadata: F5(A),
      ...Z
    };
  }, "de_GetOpenIdTokenForDeveloperIdentityCommand");
  var wv4 = CA(async (A, B) => {
    if (A.statusCode >= 300) {
      return sZ(A, B);
    }
    let Q = await XY.parseJsonBody(A.body, B);
    let Z = {};
    Z = KA._json(Q);
    return {
      $metadata: F5(A),
      ...Z
    };
  }, "de_GetPrincipalTagAttributeMapCommand");
  var qv4 = CA(async (A, B) => {
    if (A.statusCode >= 300) {
      return sZ(A, B);
    }
    let Q = await XY.parseJsonBody(A.body, B);
    let Z = {};
    Z = nv4(Q, B);
    return {
      $metadata: F5(A),
      ...Z
    };
  }, "de_ListIdentitiesCommand");
  var Nv4 = CA(async (A, B) => {
    if (A.statusCode >= 300) {
      return sZ(A, B);
    }
    let Q = await XY.parseJsonBody(A.body, B);
    let Z = {};
    Z = KA._json(Q);
    return {
      $metadata: F5(A),
      ...Z
    };
  }, "de_ListIdentityPoolsCommand");
  var Lv4 = CA(async (A, B) => {
    if (A.statusCode >= 300) {
      return sZ(A, B);
    }
    let Q = await XY.parseJsonBody(A.body, B);
    let Z = {};
    Z = KA._json(Q);
    return {
      $metadata: F5(A),
      ...Z
    };
  }, "de_ListTagsForResourceCommand");
  var Mv4 = CA(async (A, B) => {
    if (A.statusCode >= 300) {
      return sZ(A, B);
    }
    let Q = await XY.parseJsonBody(A.body, B);
    let Z = {};
    Z = KA._json(Q);
    return {
      $metadata: F5(A),
      ...Z
    };
  }, "de_LookupDeveloperIdentityCommand");
  var Ov4 = CA(async (A, B) => {
    if (A.statusCode >= 300) {
      return sZ(A, B);
    }
    let Q = await XY.parseJsonBody(A.body, B);
    let Z = {};
    Z = KA._json(Q);
    return {
      $metadata: F5(A),
      ...Z
    };
  }, "de_MergeDeveloperIdentitiesCommand");
  var Rv4 = CA(async (A, B) => {
    if (A.statusCode >= 300) {
      return sZ(A, B);
    }
    await KA.collectBody(A.body, B);
    return {
      $metadata: F5(A)
    };
  }, "de_SetIdentityPoolRolesCommand");
  var Tv4 = CA(async (A, B) => {
    if (A.statusCode >= 300) {
      return sZ(A, B);
    }
    let Q = await XY.parseJsonBody(A.body, B);
    let Z = {};
    Z = KA._json(Q);
    return {
      $metadata: F5(A),
      ...Z
    };
  }, "de_SetPrincipalTagAttributeMapCommand");
  var Pv4 = CA(async (A, B) => {
    if (A.statusCode >= 300) {
      return sZ(A, B);
    }
    let Q = await XY.parseJsonBody(A.body, B);
    let Z = {};
    Z = KA._json(Q);
    return {
      $metadata: F5(A),
      ...Z
    };
  }, "de_TagResourceCommand");
  var Sv4 = CA(async (A, B) => {
    if (A.statusCode >= 300) {
      return sZ(A, B);
    }
    await KA.collectBody(A.body, B);
    return {
      $metadata: F5(A)
    };
  }, "de_UnlinkDeveloperIdentityCommand");
  var jv4 = CA(async (A, B) => {
    if (A.statusCode >= 300) {
      return sZ(A, B);
    }
    await KA.collectBody(A.body, B);
    return {
      $metadata: F5(A)
    };
  }, "de_UnlinkIdentityCommand");
  var yv4 = CA(async (A, B) => {
    if (A.statusCode >= 300) {
      return sZ(A, B);
    }
    let Q = await XY.parseJsonBody(A.body, B);
    let Z = {};
    Z = KA._json(Q);
    return {
      $metadata: F5(A),
      ...Z
    };
  }, "de_UntagResourceCommand");
  var kv4 = CA(async (A, B) => {
    if (A.statusCode >= 300) {
      return sZ(A, B);
    }
    let Q = await XY.parseJsonBody(A.body, B);
    let Z = {};
    Z = KA._json(Q);
    return {
      $metadata: F5(A),
      ...Z
    };
  }, "de_UpdateIdentityPoolCommand");
  var sZ = CA(async (A, B) => {
    let Q = {
      ...A,
      body: await XY.parseJsonErrorBody(A.body, B)
    };
    let Z = XY.loadRestJsonErrorCode(A, Q.body);
    switch (Z) {
      case "InternalErrorException":
      case "com.amazonaws.cognitoidentity#InternalErrorException":
        throw await bv4(Q, B);
      case "InvalidParameterException":
      case "com.amazonaws.cognitoidentity#InvalidParameterException":
        throw await hv4(Q, B);
      case "LimitExceededException":
      case "com.amazonaws.cognitoidentity#LimitExceededException":
        throw await gv4(Q, B);
      case "NotAuthorizedException":
      case "com.amazonaws.cognitoidentity#NotAuthorizedException":
        throw await uv4(Q, B);
      case "ResourceConflictException":
      case "com.amazonaws.cognitoidentity#ResourceConflictException":
        throw await mv4(Q, B);
      case "TooManyRequestsException":
      case "com.amazonaws.cognitoidentity#TooManyRequestsException":
        throw await cv4(Q, B);
      case "ResourceNotFoundException":
      case "com.amazonaws.cognitoidentity#ResourceNotFoundException":
        throw await dv4(Q, B);
      case "ExternalServiceException":
      case "com.amazonaws.cognitoidentity#ExternalServiceException":
        throw await vv4(Q, B);
      case "InvalidIdentityPoolConfigurationException":
      case "com.amazonaws.cognitoidentity#InvalidIdentityPoolConfigurationException":
        throw await fv4(Q, B);
      case "DeveloperUserAlreadyRegisteredException":
      case "com.amazonaws.cognitoidentity#DeveloperUserAlreadyRegisteredException":
        throw await xv4(Q, B);
      case "ConcurrentModificationException":
      case "com.amazonaws.cognitoidentity#ConcurrentModificationException":
        throw await _v4(Q, B);
      default:
        let G = Q.body;
        return av4({
          output: A,
          parsedBody: G,
          errorCode: Z
        });
    }
  }, "de_CommandError");
  var _v4 = CA(async (A, B) => {
    let Q = A.body;
    let Z = KA._json(Q);
    let G = new gK2({
      $metadata: F5(A),
      ...Z
    });
    return KA.decorateServiceException(G, Q);
  }, "de_ConcurrentModificationExceptionRes");
  var xv4 = CA(async (A, B) => {
    let Q = A.body;
    let Z = KA._json(Q);
    let G = new hK2({
      $metadata: F5(A),
      ...Z
    });
    return KA.decorateServiceException(G, Q);
  }, "de_DeveloperUserAlreadyRegisteredExceptionRes");
  var vv4 = CA(async (A, B) => {
    let Q = A.body;
    let Z = KA._json(Q);
    let G = new bK2({
      $metadata: F5(A),
      ...Z
    });
    return KA.decorateServiceException(G, Q);
  }, "de_ExternalServiceExceptionRes");
  var bv4 = CA(async (A, B) => {
    let Q = A.body;
    let Z = KA._json(Q);
    let G = new SK2({
      $metadata: F5(A),
      ...Z
    });
    return KA.decorateServiceException(G, Q);
  }, "de_InternalErrorExceptionRes");
  var fv4 = CA(async (A, B) => {
    let Q = A.body;
    let Z = KA._json(Q);
    let G = new fK2({
      $metadata: F5(A),
      ...Z
    });
    return KA.decorateServiceException(G, Q);
  }, "de_InvalidIdentityPoolConfigurationExceptionRes");
  var hv4 = CA(async (A, B) => {
    let Q = A.body;
    let Z = KA._json(Q);
    let G = new jK2({
      $metadata: F5(A),
      ...Z
    });
    return KA.decorateServiceException(G, Q);
  }, "de_InvalidParameterExceptionRes");
  var gv4 = CA(async (A, B) => {
    let Q = A.body;
    let Z = KA._json(Q);
    let G = new yK2({
      $metadata: F5(A),
      ...Z
    });
    return KA.decorateServiceException(G, Q);
  }, "de_LimitExceededExceptionRes");
  var uv4 = CA(async (A, B) => {
    let Q = A.body;
    let Z = KA._json(Q);
    let G = new kK2({
      $metadata: F5(A),
      ...Z
    });
    return KA.decorateServiceException(G, Q);
  }, "de_NotAuthorizedExceptionRes");
  var mv4 = CA(async (A, B) => {
    let Q = A.body;
    let Z = KA._json(Q);
    let G = new _K2({
      $metadata: F5(A),
      ...Z
    });
    return KA.decorateServiceException(G, Q);
  }, "de_ResourceConflictExceptionRes");
  var dv4 = CA(async (A, B) => {
    let Q = A.body;
    let Z = KA._json(Q);
    let G = new vK2({
      $metadata: F5(A),
      ...Z
    });
    return KA.decorateServiceException(G, Q);
  }, "de_ResourceNotFoundExceptionRes");
  var cv4 = CA(async (A, B) => {
    let Q = A.body;
    let Z = KA._json(Q);
    let G = new xK2({
      $metadata: F5(A),
      ...Z
    });
    return KA.decorateServiceException(G, Q);
  }, "de_TooManyRequestsExceptionRes");
  var lv4 = CA((A, B) => {
    return KA.take(A, {
      AccessKeyId: KA.expectString,
      Expiration: CA(Q => KA.expectNonNull(KA.parseEpochTimestamp(KA.expectNumber(Q))), "Expiration"),
      SecretKey: KA.expectString,
      SessionToken: KA.expectString
    });
  }, "de_Credentials");
  var pv4 = CA((A, B) => {
    return KA.take(A, {
      Credentials: CA(Q => lv4(Q, B), "Credentials"),
      IdentityId: KA.expectString
    });
  }, "de_GetCredentialsForIdentityResponse");
  var iv4 = CA((A, B) => {
    return (A || []).filter(Z => Z != null).map(Z => {
      return sK2(Z, B);
    });
  }, "de_IdentitiesList");
  var sK2 = CA((A, B) => {
    return KA.take(A, {
      CreationDate: CA(Q => KA.expectNonNull(KA.parseEpochTimestamp(KA.expectNumber(Q))), "CreationDate"),
      IdentityId: KA.expectString,
      LastModifiedDate: CA(Q => KA.expectNonNull(KA.parseEpochTimestamp(KA.expectNumber(Q))), "LastModifiedDate"),
      Logins: KA._json
    });
  }, "de_IdentityDescription");
  var nv4 = CA((A, B) => {
    return KA.take(A, {
      Identities: CA(Q => iv4(Q, B), "Identities"),
      IdentityPoolId: KA.expectString,
      NextToken: KA.expectString
    });
  }, "de_ListIdentitiesResponse");
  var F5 = CA(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var av4 = KA.withBaseException(xz);
  var rZ = CA(async (A, B, Q, Z, G) => {
    let {
      hostname: Y,
      protocol: I = "https",
      port: W,
      path: J
    } = await A.endpoint();
    let X = {
      protocol: I,
      hostname: Y,
      port: W,
      method: "POST",
      path: J.endsWith("/") ? J.slice(0, -1) + Q : J + Q,
      headers: B
    };
    if (Z !== undefined) {
      X.hostname = Z;
    }
    if (G !== undefined) {
      X.body = G;
    }
    return new WZ0.HttpRequest(X);
  }, "buildHttpRpcRequest");
  function UZ(A) {
    return {
      "content-type": "application/x-amz-json-1.1",
      "x-amz-target": `AWSCognitoIdentityService.${A}`
    };
  }
  CA(UZ, "sharedHeaders");
  var rK2 = class extends KA.Command.classBuilder().ep(nZ).m(function (A, B, Q, Z) {
    return [aZ.getSerdePlugin(Q, this.serialize, this.deserialize), CZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSCognitoIdentityService", "CreateIdentityPool", {}).n("CognitoIdentityClient", "CreateIdentityPoolCommand").f(undefined, undefined).ser(mx4).de(Fv4).build() {
    static {
      CA(this, "CreateIdentityPoolCommand");
    }
  };
  var oK2 = class extends KA.Command.classBuilder().ep(nZ).m(function (A, B, Q, Z) {
    return [aZ.getSerdePlugin(Q, this.serialize, this.deserialize), CZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSCognitoIdentityService", "DeleteIdentities", {}).n("CognitoIdentityClient", "DeleteIdentitiesCommand").f(undefined, undefined).ser(dx4).de(Vv4).build() {
    static {
      CA(this, "DeleteIdentitiesCommand");
    }
  };
  var tK2 = class extends KA.Command.classBuilder().ep(nZ).m(function (A, B, Q, Z) {
    return [aZ.getSerdePlugin(Q, this.serialize, this.deserialize), CZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSCognitoIdentityService", "DeleteIdentityPool", {}).n("CognitoIdentityClient", "DeleteIdentityPoolCommand").f(undefined, undefined).ser(cx4).de(Kv4).build() {
    static {
      CA(this, "DeleteIdentityPoolCommand");
    }
  };
  var eK2 = class extends KA.Command.classBuilder().ep(nZ).m(function (A, B, Q, Z) {
    return [aZ.getSerdePlugin(Q, this.serialize, this.deserialize), CZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSCognitoIdentityService", "DescribeIdentity", {}).n("CognitoIdentityClient", "DescribeIdentityCommand").f(undefined, undefined).ser(lx4).de(Hv4).build() {
    static {
      CA(this, "DescribeIdentityCommand");
    }
  };
  var AH2 = class extends KA.Command.classBuilder().ep(nZ).m(function (A, B, Q, Z) {
    return [aZ.getSerdePlugin(Q, this.serialize, this.deserialize), CZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSCognitoIdentityService", "DescribeIdentityPool", {}).n("CognitoIdentityClient", "DescribeIdentityPoolCommand").f(undefined, undefined).ser(px4).de(zv4).build() {
    static {
      CA(this, "DescribeIdentityPoolCommand");
    }
  };
  var BH2 = class extends KA.Command.classBuilder().ep(nZ).m(function (A, B, Q, Z) {
    return [aZ.getSerdePlugin(Q, this.serialize, this.deserialize), CZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSCognitoIdentityService", "GetCredentialsForIdentity", {}).n("CognitoIdentityClient", "GetCredentialsForIdentityCommand").f(uK2, dK2).ser(ix4).de(Dv4).build() {
    static {
      CA(this, "GetCredentialsForIdentityCommand");
    }
  };
  var QH2 = class extends KA.Command.classBuilder().ep(nZ).m(function (A, B, Q, Z) {
    return [aZ.getSerdePlugin(Q, this.serialize, this.deserialize), CZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSCognitoIdentityService", "GetId", {}).n("CognitoIdentityClient", "GetIdCommand").f(cK2, undefined).ser(nx4).de(Cv4).build() {
    static {
      CA(this, "GetIdCommand");
    }
  };
  var ZH2 = class extends KA.Command.classBuilder().ep(nZ).m(function (A, B, Q, Z) {
    return [aZ.getSerdePlugin(Q, this.serialize, this.deserialize), CZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSCognitoIdentityService", "GetIdentityPoolRoles", {}).n("CognitoIdentityClient", "GetIdentityPoolRolesCommand").f(undefined, undefined).ser(ax4).de(Uv4).build() {
    static {
      CA(this, "GetIdentityPoolRolesCommand");
    }
  };
  var GH2 = class extends KA.Command.classBuilder().ep(nZ).m(function (A, B, Q, Z) {
    return [aZ.getSerdePlugin(Q, this.serialize, this.deserialize), CZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSCognitoIdentityService", "GetOpenIdToken", {}).n("CognitoIdentityClient", "GetOpenIdTokenCommand").f(lK2, pK2).ser(sx4).de(Ev4).build() {
    static {
      CA(this, "GetOpenIdTokenCommand");
    }
  };
  var YH2 = class extends KA.Command.classBuilder().ep(nZ).m(function (A, B, Q, Z) {
    return [aZ.getSerdePlugin(Q, this.serialize, this.deserialize), CZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSCognitoIdentityService", "GetOpenIdTokenForDeveloperIdentity", {}).n("CognitoIdentityClient", "GetOpenIdTokenForDeveloperIdentityCommand").f(iK2, nK2).ser(rx4).de($v4).build() {
    static {
      CA(this, "GetOpenIdTokenForDeveloperIdentityCommand");
    }
  };
  var IH2 = class extends KA.Command.classBuilder().ep(nZ).m(function (A, B, Q, Z) {
    return [aZ.getSerdePlugin(Q, this.serialize, this.deserialize), CZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSCognitoIdentityService", "GetPrincipalTagAttributeMap", {}).n("CognitoIdentityClient", "GetPrincipalTagAttributeMapCommand").f(undefined, undefined).ser(ox4).de(wv4).build() {
    static {
      CA(this, "GetPrincipalTagAttributeMapCommand");
    }
  };
  var WH2 = class extends KA.Command.classBuilder().ep(nZ).m(function (A, B, Q, Z) {
    return [aZ.getSerdePlugin(Q, this.serialize, this.deserialize), CZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSCognitoIdentityService", "ListIdentities", {}).n("CognitoIdentityClient", "ListIdentitiesCommand").f(undefined, undefined).ser(tx4).de(qv4).build() {
    static {
      CA(this, "ListIdentitiesCommand");
    }
  };
  var XZ0 = class extends KA.Command.classBuilder().ep(nZ).m(function (A, B, Q, Z) {
    return [aZ.getSerdePlugin(Q, this.serialize, this.deserialize), CZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSCognitoIdentityService", "ListIdentityPools", {}).n("CognitoIdentityClient", "ListIdentityPoolsCommand").f(undefined, undefined).ser(ex4).de(Nv4).build() {
    static {
      CA(this, "ListIdentityPoolsCommand");
    }
  };
  var JH2 = class extends KA.Command.classBuilder().ep(nZ).m(function (A, B, Q, Z) {
    return [aZ.getSerdePlugin(Q, this.serialize, this.deserialize), CZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSCognitoIdentityService", "ListTagsForResource", {}).n("CognitoIdentityClient", "ListTagsForResourceCommand").f(undefined, undefined).ser(Av4).de(Lv4).build() {
    static {
      CA(this, "ListTagsForResourceCommand");
    }
  };
  var XH2 = class extends KA.Command.classBuilder().ep(nZ).m(function (A, B, Q, Z) {
    return [aZ.getSerdePlugin(Q, this.serialize, this.deserialize), CZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSCognitoIdentityService", "LookupDeveloperIdentity", {}).n("CognitoIdentityClient", "LookupDeveloperIdentityCommand").f(undefined, undefined).ser(Bv4).de(Mv4).build() {
    static {
      CA(this, "LookupDeveloperIdentityCommand");
    }
  };
  var FH2 = class extends KA.Command.classBuilder().ep(nZ).m(function (A, B, Q, Z) {
    return [aZ.getSerdePlugin(Q, this.serialize, this.deserialize), CZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSCognitoIdentityService", "MergeDeveloperIdentities", {}).n("CognitoIdentityClient", "MergeDeveloperIdentitiesCommand").f(undefined, undefined).ser(Qv4).de(Ov4).build() {
    static {
      CA(this, "MergeDeveloperIdentitiesCommand");
    }
  };
  var VH2 = class extends KA.Command.classBuilder().ep(nZ).m(function (A, B, Q, Z) {
    return [aZ.getSerdePlugin(Q, this.serialize, this.deserialize), CZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSCognitoIdentityService", "SetIdentityPoolRoles", {}).n("CognitoIdentityClient", "SetIdentityPoolRolesCommand").f(undefined, undefined).ser(Zv4).de(Rv4).build() {
    static {
      CA(this, "SetIdentityPoolRolesCommand");
    }
  };
  var KH2 = class extends KA.Command.classBuilder().ep(nZ).m(function (A, B, Q, Z) {
    return [aZ.getSerdePlugin(Q, this.serialize, this.deserialize), CZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSCognitoIdentityService", "SetPrincipalTagAttributeMap", {}).n("CognitoIdentityClient", "SetPrincipalTagAttributeMapCommand").f(undefined, undefined).ser(Gv4).de(Tv4).build() {
    static {
      CA(this, "SetPrincipalTagAttributeMapCommand");
    }
  };
  var HH2 = class extends KA.Command.classBuilder().ep(nZ).m(function (A, B, Q, Z) {
    return [aZ.getSerdePlugin(Q, this.serialize, this.deserialize), CZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSCognitoIdentityService", "TagResource", {}).n("CognitoIdentityClient", "TagResourceCommand").f(undefined, undefined).ser(Yv4).de(Pv4).build() {
    static {
      CA(this, "TagResourceCommand");
    }
  };
  var zH2 = class extends KA.Command.classBuilder().ep(nZ).m(function (A, B, Q, Z) {
    return [aZ.getSerdePlugin(Q, this.serialize, this.deserialize), CZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSCognitoIdentityService", "UnlinkDeveloperIdentity", {}).n("CognitoIdentityClient", "UnlinkDeveloperIdentityCommand").f(undefined, undefined).ser(Iv4).de(Sv4).build() {
    static {
      CA(this, "UnlinkDeveloperIdentityCommand");
    }
  };
  var DH2 = class extends KA.Command.classBuilder().ep(nZ).m(function (A, B, Q, Z) {
    return [aZ.getSerdePlugin(Q, this.serialize, this.deserialize), CZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSCognitoIdentityService", "UnlinkIdentity", {}).n("CognitoIdentityClient", "UnlinkIdentityCommand").f(aK2, undefined).ser(Wv4).de(jv4).build() {
    static {
      CA(this, "UnlinkIdentityCommand");
    }
  };
  var CH2 = class extends KA.Command.classBuilder().ep(nZ).m(function (A, B, Q, Z) {
    return [aZ.getSerdePlugin(Q, this.serialize, this.deserialize), CZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSCognitoIdentityService", "UntagResource", {}).n("CognitoIdentityClient", "UntagResourceCommand").f(undefined, undefined).ser(Jv4).de(yv4).build() {
    static {
      CA(this, "UntagResourceCommand");
    }
  };
  var UH2 = class extends KA.Command.classBuilder().ep(nZ).m(function (A, B, Q, Z) {
    return [aZ.getSerdePlugin(Q, this.serialize, this.deserialize), CZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSCognitoIdentityService", "UpdateIdentityPool", {}).n("CognitoIdentityClient", "UpdateIdentityPoolCommand").f(undefined, undefined).ser(Xv4).de(kv4).build() {
    static {
      CA(this, "UpdateIdentityPoolCommand");
    }
  };
  var sv4 = {
    CreateIdentityPoolCommand: rK2,
    DeleteIdentitiesCommand: oK2,
    DeleteIdentityPoolCommand: tK2,
    DescribeIdentityCommand: eK2,
    DescribeIdentityPoolCommand: AH2,
    GetCredentialsForIdentityCommand: BH2,
    GetIdCommand: QH2,
    GetIdentityPoolRolesCommand: ZH2,
    GetOpenIdTokenCommand: GH2,
    GetOpenIdTokenForDeveloperIdentityCommand: YH2,
    GetPrincipalTagAttributeMapCommand: IH2,
    ListIdentitiesCommand: WH2,
    ListIdentityPoolsCommand: XZ0,
    ListTagsForResourceCommand: JH2,
    LookupDeveloperIdentityCommand: XH2,
    MergeDeveloperIdentitiesCommand: FH2,
    SetIdentityPoolRolesCommand: VH2,
    SetPrincipalTagAttributeMapCommand: KH2,
    TagResourceCommand: HH2,
    UnlinkDeveloperIdentityCommand: zH2,
    UnlinkIdentityCommand: DH2,
    UntagResourceCommand: CH2,
    UpdateIdentityPoolCommand: UH2
  };
  var EH2 = class extends JZ0 {
    static {
      CA(this, "CognitoIdentity");
    }
  };
  KA.createAggregatedClient(sv4, EH2);
  var rv4 = SL1.createPaginator(JZ0, XZ0, "NextToken", "NextToken", "MaxResults");
}