(CM8, n80) => {
  var {
    defineProperty: LN1,
    getOwnPropertyDescriptor: Wq4,
    getOwnPropertyNames: Jq4
  } = Object;
  var Xq4 = Object.prototype.hasOwnProperty;
  var xA = (A, B) => LN1(A, "name", {
    value: B,
    configurable: true
  });
  var Fq4 = (A, B) => {
    for (var Q in B) {
      LN1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var m80 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Jq4(B)) {
        if (!Xq4.call(A, G) && G !== Q) {
          LN1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Wq4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Vq4 = (A, B, Q) => {
    m80(A, B, "default");
    return Q && m80(Q, B, "default");
  };
  var Kq4 = A => m80(LN1({}, "__esModule", {
    value: true
  }), A);
  var c80 = {};
  Fq4(c80, {
    AssumeRoleCommand: () => p80,
    AssumeRoleResponseFilterSensitiveLog: () => w32,
    AssumeRoleWithSAMLCommand: () => j32,
    AssumeRoleWithSAMLRequestFilterSensitiveLog: () => q32,
    AssumeRoleWithSAMLResponseFilterSensitiveLog: () => N32,
    AssumeRoleWithWebIdentityCommand: () => i80,
    AssumeRoleWithWebIdentityRequestFilterSensitiveLog: () => L32,
    AssumeRoleWithWebIdentityResponseFilterSensitiveLog: () => M32,
    AssumeRootCommand: () => y32,
    AssumeRootResponseFilterSensitiveLog: () => O32,
    ClientInputEndpointParameters: () => gN4.ClientInputEndpointParameters,
    CredentialsFilterSensitiveLog: () => kg,
    DecodeAuthorizationMessageCommand: () => k32,
    ExpiredTokenException: () => K32,
    GetAccessKeyInfoCommand: () => _32,
    GetCallerIdentityCommand: () => x32,
    GetFederationTokenCommand: () => v32,
    GetFederationTokenResponseFilterSensitiveLog: () => R32,
    GetSessionTokenCommand: () => b32,
    GetSessionTokenResponseFilterSensitiveLog: () => T32,
    IDPCommunicationErrorException: () => E32,
    IDPRejectedClaimException: () => C32,
    InvalidAuthorizationMessageException: () => $32,
    InvalidIdentityTokenException: () => U32,
    MalformedPolicyDocumentException: () => H32,
    PackedPolicyTooLargeException: () => z32,
    RegionDisabledException: () => D32,
    STS: () => f32,
    STSServiceException: () => EL,
    decorateDefaultCredentialProvider: () => dN4,
    getDefaultRoleAssumer: () => c32,
    getDefaultRoleAssumerWithWebIdentity: () => l32
  });
  n80.exports = Kq4(c80);
  Vq4(c80, W51(), n80.exports);
  var RT = y6();
  var TT = S7();
  var Hq4 = iC();
  var lB = u4();
  var EL = class A extends lB.ServiceException {
    static {
      xA(this, "STSServiceException");
    }
    constructor(B) {
      super(B);
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var K32 = class A extends EL {
    static {
      xA(this, "ExpiredTokenException");
    }
    name = "ExpiredTokenException";
    $fault = "client";
    constructor(B) {
      super({
        name: "ExpiredTokenException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var H32 = class A extends EL {
    static {
      xA(this, "MalformedPolicyDocumentException");
    }
    name = "MalformedPolicyDocumentException";
    $fault = "client";
    constructor(B) {
      super({
        name: "MalformedPolicyDocumentException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var z32 = class A extends EL {
    static {
      xA(this, "PackedPolicyTooLargeException");
    }
    name = "PackedPolicyTooLargeException";
    $fault = "client";
    constructor(B) {
      super({
        name: "PackedPolicyTooLargeException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var D32 = class A extends EL {
    static {
      xA(this, "RegionDisabledException");
    }
    name = "RegionDisabledException";
    $fault = "client";
    constructor(B) {
      super({
        name: "RegionDisabledException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var C32 = class A extends EL {
    static {
      xA(this, "IDPRejectedClaimException");
    }
    name = "IDPRejectedClaimException";
    $fault = "client";
    constructor(B) {
      super({
        name: "IDPRejectedClaimException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var U32 = class A extends EL {
    static {
      xA(this, "InvalidIdentityTokenException");
    }
    name = "InvalidIdentityTokenException";
    $fault = "client";
    constructor(B) {
      super({
        name: "InvalidIdentityTokenException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var E32 = class A extends EL {
    static {
      xA(this, "IDPCommunicationErrorException");
    }
    name = "IDPCommunicationErrorException";
    $fault = "client";
    constructor(B) {
      super({
        name: "IDPCommunicationErrorException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var $32 = class A extends EL {
    static {
      xA(this, "InvalidAuthorizationMessageException");
    }
    name = "InvalidAuthorizationMessageException";
    $fault = "client";
    constructor(B) {
      super({
        name: "InvalidAuthorizationMessageException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var kg = xA(A => ({
    ...A,
    ...(A.SecretAccessKey && {
      SecretAccessKey: lB.SENSITIVE_STRING
    })
  }), "CredentialsFilterSensitiveLog");
  var w32 = xA(A => ({
    ...A,
    ...(A.Credentials && {
      Credentials: kg(A.Credentials)
    })
  }), "AssumeRoleResponseFilterSensitiveLog");
  var q32 = xA(A => ({
    ...A,
    ...(A.SAMLAssertion && {
      SAMLAssertion: lB.SENSITIVE_STRING
    })
  }), "AssumeRoleWithSAMLRequestFilterSensitiveLog");
  var N32 = xA(A => ({
    ...A,
    ...(A.Credentials && {
      Credentials: kg(A.Credentials)
    })
  }), "AssumeRoleWithSAMLResponseFilterSensitiveLog");
  var L32 = xA(A => ({
    ...A,
    ...(A.WebIdentityToken && {
      WebIdentityToken: lB.SENSITIVE_STRING
    })
  }), "AssumeRoleWithWebIdentityRequestFilterSensitiveLog");
  var M32 = xA(A => ({
    ...A,
    ...(A.Credentials && {
      Credentials: kg(A.Credentials)
    })
  }), "AssumeRoleWithWebIdentityResponseFilterSensitiveLog");
  var O32 = xA(A => ({
    ...A,
    ...(A.Credentials && {
      Credentials: kg(A.Credentials)
    })
  }), "AssumeRootResponseFilterSensitiveLog");
  var R32 = xA(A => ({
    ...A,
    ...(A.Credentials && {
      Credentials: kg(A.Credentials)
    })
  }), "GetFederationTokenResponseFilterSensitiveLog");
  var T32 = xA(A => ({
    ...A,
    ...(A.Credentials && {
      Credentials: kg(A.Credentials)
    })
  }), "GetSessionTokenResponseFilterSensitiveLog");
  var $L = SW();
  var zq4 = BV();
  var Dq4 = xA(async (A, B) => {
    let Q = jT;
    let Z;
    Z = xT({
      ...mq4(A, B),
      [kT]: $N4,
      [_T]: yT
    });
    return ST(B, Q, "/", undefined, Z);
  }, "se_AssumeRoleCommand");
  var Cq4 = xA(async (A, B) => {
    let Q = jT;
    let Z;
    Z = xT({
      ...dq4(A, B),
      [kT]: wN4,
      [_T]: yT
    });
    return ST(B, Q, "/", undefined, Z);
  }, "se_AssumeRoleWithSAMLCommand");
  var Uq4 = xA(async (A, B) => {
    let Q = jT;
    let Z;
    Z = xT({
      ...cq4(A, B),
      [kT]: qN4,
      [_T]: yT
    });
    return ST(B, Q, "/", undefined, Z);
  }, "se_AssumeRoleWithWebIdentityCommand");
  var Eq4 = xA(async (A, B) => {
    let Q = jT;
    let Z;
    Z = xT({
      ...lq4(A, B),
      [kT]: NN4,
      [_T]: yT
    });
    return ST(B, Q, "/", undefined, Z);
  }, "se_AssumeRootCommand");
  var $q4 = xA(async (A, B) => {
    let Q = jT;
    let Z;
    Z = xT({
      ...pq4(A, B),
      [kT]: LN4,
      [_T]: yT
    });
    return ST(B, Q, "/", undefined, Z);
  }, "se_DecodeAuthorizationMessageCommand");
  var wq4 = xA(async (A, B) => {
    let Q = jT;
    let Z;
    Z = xT({
      ...iq4(A, B),
      [kT]: MN4,
      [_T]: yT
    });
    return ST(B, Q, "/", undefined, Z);
  }, "se_GetAccessKeyInfoCommand");
  var qq4 = xA(async (A, B) => {
    let Q = jT;
    let Z;
    Z = xT({
      ...nq4(A, B),
      [kT]: ON4,
      [_T]: yT
    });
    return ST(B, Q, "/", undefined, Z);
  }, "se_GetCallerIdentityCommand");
  var Nq4 = xA(async (A, B) => {
    let Q = jT;
    let Z;
    Z = xT({
      ...aq4(A, B),
      [kT]: RN4,
      [_T]: yT
    });
    return ST(B, Q, "/", undefined, Z);
  }, "se_GetFederationTokenCommand");
  var Lq4 = xA(async (A, B) => {
    let Q = jT;
    let Z;
    Z = xT({
      ...sq4(A, B),
      [kT]: TN4,
      [_T]: yT
    });
    return ST(B, Q, "/", undefined, Z);
  }, "se_GetSessionTokenCommand");
  var Mq4 = xA(async (A, B) => {
    if (A.statusCode >= 300) {
      return PT(A, B);
    }
    let Q = await $L.parseXmlBody(A.body, B);
    let Z = {};
    Z = AN4(Q.AssumeRoleResult, B);
    return {
      $metadata: pJ(A),
      ...Z
    };
  }, "de_AssumeRoleCommand");
  var Oq4 = xA(async (A, B) => {
    if (A.statusCode >= 300) {
      return PT(A, B);
    }
    let Q = await $L.parseXmlBody(A.body, B);
    let Z = {};
    Z = BN4(Q.AssumeRoleWithSAMLResult, B);
    return {
      $metadata: pJ(A),
      ...Z
    };
  }, "de_AssumeRoleWithSAMLCommand");
  var Rq4 = xA(async (A, B) => {
    if (A.statusCode >= 300) {
      return PT(A, B);
    }
    let Q = await $L.parseXmlBody(A.body, B);
    let Z = {};
    Z = QN4(Q.AssumeRoleWithWebIdentityResult, B);
    return {
      $metadata: pJ(A),
      ...Z
    };
  }, "de_AssumeRoleWithWebIdentityCommand");
  var Tq4 = xA(async (A, B) => {
    if (A.statusCode >= 300) {
      return PT(A, B);
    }
    let Q = await $L.parseXmlBody(A.body, B);
    let Z = {};
    Z = ZN4(Q.AssumeRootResult, B);
    return {
      $metadata: pJ(A),
      ...Z
    };
  }, "de_AssumeRootCommand");
  var Pq4 = xA(async (A, B) => {
    if (A.statusCode >= 300) {
      return PT(A, B);
    }
    let Q = await $L.parseXmlBody(A.body, B);
    let Z = {};
    Z = GN4(Q.DecodeAuthorizationMessageResult, B);
    return {
      $metadata: pJ(A),
      ...Z
    };
  }, "de_DecodeAuthorizationMessageCommand");
  var Sq4 = xA(async (A, B) => {
    if (A.statusCode >= 300) {
      return PT(A, B);
    }
    let Q = await $L.parseXmlBody(A.body, B);
    let Z = {};
    Z = WN4(Q.GetAccessKeyInfoResult, B);
    return {
      $metadata: pJ(A),
      ...Z
    };
  }, "de_GetAccessKeyInfoCommand");
  var jq4 = xA(async (A, B) => {
    if (A.statusCode >= 300) {
      return PT(A, B);
    }
    let Q = await $L.parseXmlBody(A.body, B);
    let Z = {};
    Z = JN4(Q.GetCallerIdentityResult, B);
    return {
      $metadata: pJ(A),
      ...Z
    };
  }, "de_GetCallerIdentityCommand");
  var yq4 = xA(async (A, B) => {
    if (A.statusCode >= 300) {
      return PT(A, B);
    }
    let Q = await $L.parseXmlBody(A.body, B);
    let Z = {};
    Z = XN4(Q.GetFederationTokenResult, B);
    return {
      $metadata: pJ(A),
      ...Z
    };
  }, "de_GetFederationTokenCommand");
  var kq4 = xA(async (A, B) => {
    if (A.statusCode >= 300) {
      return PT(A, B);
    }
    let Q = await $L.parseXmlBody(A.body, B);
    let Z = {};
    Z = FN4(Q.GetSessionTokenResult, B);
    return {
      $metadata: pJ(A),
      ...Z
    };
  }, "de_GetSessionTokenCommand");
  var PT = xA(async (A, B) => {
    let Q = {
      ...A,
      body: await $L.parseXmlErrorBody(A.body, B)
    };
    let Z = PN4(A, Q.body);
    switch (Z) {
      case "ExpiredTokenException":
      case "com.amazonaws.sts#ExpiredTokenException":
        throw await _q4(Q, B);
      case "MalformedPolicyDocument":
      case "com.amazonaws.sts#MalformedPolicyDocumentException":
        throw await hq4(Q, B);
      case "PackedPolicyTooLarge":
      case "com.amazonaws.sts#PackedPolicyTooLargeException":
        throw await gq4(Q, B);
      case "RegionDisabledException":
      case "com.amazonaws.sts#RegionDisabledException":
        throw await uq4(Q, B);
      case "IDPRejectedClaim":
      case "com.amazonaws.sts#IDPRejectedClaimException":
        throw await vq4(Q, B);
      case "InvalidIdentityToken":
      case "com.amazonaws.sts#InvalidIdentityTokenException":
        throw await fq4(Q, B);
      case "IDPCommunicationError":
      case "com.amazonaws.sts#IDPCommunicationErrorException":
        throw await xq4(Q, B);
      case "InvalidAuthorizationMessageException":
      case "com.amazonaws.sts#InvalidAuthorizationMessageException":
        throw await bq4(Q, B);
      default:
        let G = Q.body;
        return EN4({
          output: A,
          parsedBody: G.Error,
          errorCode: Z
        });
    }
  }, "de_CommandError");
  var _q4 = xA(async (A, B) => {
    let Q = A.body;
    let Z = YN4(Q.Error, B);
    let G = new K32({
      $metadata: pJ(A),
      ...Z
    });
    return lB.decorateServiceException(G, Q);
  }, "de_ExpiredTokenExceptionRes");
  var xq4 = xA(async (A, B) => {
    let Q = A.body;
    let Z = VN4(Q.Error, B);
    let G = new E32({
      $metadata: pJ(A),
      ...Z
    });
    return lB.decorateServiceException(G, Q);
  }, "de_IDPCommunicationErrorExceptionRes");
  var vq4 = xA(async (A, B) => {
    let Q = A.body;
    let Z = KN4(Q.Error, B);
    let G = new C32({
      $metadata: pJ(A),
      ...Z
    });
    return lB.decorateServiceException(G, Q);
  }, "de_IDPRejectedClaimExceptionRes");
  var bq4 = xA(async (A, B) => {
    let Q = A.body;
    let Z = HN4(Q.Error, B);
    let G = new $32({
      $metadata: pJ(A),
      ...Z
    });
    return lB.decorateServiceException(G, Q);
  }, "de_InvalidAuthorizationMessageExceptionRes");
  var fq4 = xA(async (A, B) => {
    let Q = A.body;
    let Z = zN4(Q.Error, B);
    let G = new U32({
      $metadata: pJ(A),
      ...Z
    });
    return lB.decorateServiceException(G, Q);
  }, "de_InvalidIdentityTokenExceptionRes");
  var hq4 = xA(async (A, B) => {
    let Q = A.body;
    let Z = DN4(Q.Error, B);
    let G = new H32({
      $metadata: pJ(A),
      ...Z
    });
    return lB.decorateServiceException(G, Q);
  }, "de_MalformedPolicyDocumentExceptionRes");
  var gq4 = xA(async (A, B) => {
    let Q = A.body;
    let Z = CN4(Q.Error, B);
    let G = new z32({
      $metadata: pJ(A),
      ...Z
    });
    return lB.decorateServiceException(G, Q);
  }, "de_PackedPolicyTooLargeExceptionRes");
  var uq4 = xA(async (A, B) => {
    let Q = A.body;
    let Z = UN4(Q.Error, B);
    let G = new D32({
      $metadata: pJ(A),
      ...Z
    });
    return lB.decorateServiceException(G, Q);
  }, "de_RegionDisabledExceptionRes");
  var mq4 = xA((A, B) => {
    let Q = {};
    if (A[OT] != null) {
      Q[OT] = A[OT];
    }
    if (A[Yr] != null) {
      Q[Yr] = A[Yr];
    }
    if (A[BU] != null) {
      let Z = MN1(A[BU], B);
      if (A[BU]?.length === 0) {
        Q.PolicyArns = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `PolicyArns.${G}`;
        Q[I] = Y;
      });
    }
    if (A[AU] != null) {
      Q[AU] = A[AU];
    }
    if (A[yW] != null) {
      Q[yW] = A[yW];
    }
    if (A[Wr] != null) {
      let Z = S32(A[Wr], B);
      if (A[Wr]?.length === 0) {
        Q.Tags = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `Tags.${G}`;
        Q[I] = Y;
      });
    }
    if (A[b80] != null) {
      let Z = eq4(A[b80], B);
      if (A[b80]?.length === 0) {
        Q.TransitiveTagKeys = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `TransitiveTagKeys.${G}`;
        Q[I] = Y;
      });
    }
    if (A[C80] != null) {
      Q[C80] = A[C80];
    }
    if (A[Ir] != null) {
      Q[Ir] = A[Ir];
    }
    if (A[Jr] != null) {
      Q[Jr] = A[Jr];
    }
    if (A[QV] != null) {
      Q[QV] = A[QV];
    }
    if (A[R80] != null) {
      let Z = oq4(A[R80], B);
      if (A[R80]?.length === 0) {
        Q.ProvidedContexts = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `ProvidedContexts.${G}`;
        Q[I] = Y;
      });
    }
    return Q;
  }, "se_AssumeRoleRequest");
  var dq4 = xA((A, B) => {
    let Q = {};
    if (A[OT] != null) {
      Q[OT] = A[OT];
    }
    if (A[M80] != null) {
      Q[M80] = A[M80];
    }
    if (A[y80] != null) {
      Q[y80] = A[y80];
    }
    if (A[BU] != null) {
      let Z = MN1(A[BU], B);
      if (A[BU]?.length === 0) {
        Q.PolicyArns = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `PolicyArns.${G}`;
        Q[I] = Y;
      });
    }
    if (A[AU] != null) {
      Q[AU] = A[AU];
    }
    if (A[yW] != null) {
      Q[yW] = A[yW];
    }
    return Q;
  }, "se_AssumeRoleWithSAMLRequest");
  var cq4 = xA((A, B) => {
    let Q = {};
    if (A[OT] != null) {
      Q[OT] = A[OT];
    }
    if (A[Yr] != null) {
      Q[Yr] = A[Yr];
    }
    if (A[g80] != null) {
      Q[g80] = A[g80];
    }
    if (A[T80] != null) {
      Q[T80] = A[T80];
    }
    if (A[BU] != null) {
      let Z = MN1(A[BU], B);
      if (A[BU]?.length === 0) {
        Q.PolicyArns = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `PolicyArns.${G}`;
        Q[I] = Y;
      });
    }
    if (A[AU] != null) {
      Q[AU] = A[AU];
    }
    if (A[yW] != null) {
      Q[yW] = A[yW];
    }
    return Q;
  }, "se_AssumeRoleWithWebIdentityRequest");
  var lq4 = xA((A, B) => {
    let Q = {};
    if (A[v80] != null) {
      Q[v80] = A[v80];
    }
    if (A[F32] != null) {
      let Z = P32(A[F32], B);
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `TaskPolicyArn.${G}`;
        Q[I] = Y;
      });
    }
    if (A[yW] != null) {
      Q[yW] = A[yW];
    }
    return Q;
  }, "se_AssumeRootRequest");
  var pq4 = xA((A, B) => {
    let Q = {};
    if (A[U80] != null) {
      Q[U80] = A[U80];
    }
    return Q;
  }, "se_DecodeAuthorizationMessageRequest");
  var iq4 = xA((A, B) => {
    let Q = {};
    if (A[Qr] != null) {
      Q[Qr] = A[Qr];
    }
    return Q;
  }, "se_GetAccessKeyInfoRequest");
  var nq4 = xA((A, B) => {
    return {};
  }, "se_GetCallerIdentityRequest");
  var aq4 = xA((A, B) => {
    let Q = {};
    if (A[N80] != null) {
      Q[N80] = A[N80];
    }
    if (A[AU] != null) {
      Q[AU] = A[AU];
    }
    if (A[BU] != null) {
      let Z = MN1(A[BU], B);
      if (A[BU]?.length === 0) {
        Q.PolicyArns = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `PolicyArns.${G}`;
        Q[I] = Y;
      });
    }
    if (A[yW] != null) {
      Q[yW] = A[yW];
    }
    if (A[Wr] != null) {
      let Z = S32(A[Wr], B);
      if (A[Wr]?.length === 0) {
        Q.Tags = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `Tags.${G}`;
        Q[I] = Y;
      });
    }
    return Q;
  }, "se_GetFederationTokenRequest");
  var sq4 = xA((A, B) => {
    let Q = {};
    if (A[yW] != null) {
      Q[yW] = A[yW];
    }
    if (A[Ir] != null) {
      Q[Ir] = A[Ir];
    }
    if (A[Jr] != null) {
      Q[Jr] = A[Jr];
    }
    return Q;
  }, "se_GetSessionTokenRequest");
  var MN1 = xA((A, B) => {
    let Q = {};
    let Z = 1;
    for (let G of A) {
      if (G === null) {
        continue;
      }
      let Y = P32(G, B);
      Object.entries(Y).forEach(([I, W]) => {
        Q[`member.${Z}.${I}`] = W;
      });
      Z++;
    }
    return Q;
  }, "se_policyDescriptorListType");
  var P32 = xA((A, B) => {
    let Q = {};
    if (A[u80] != null) {
      Q[u80] = A[u80];
    }
    return Q;
  }, "se_PolicyDescriptorType");
  var rq4 = xA((A, B) => {
    let Q = {};
    if (A[O80] != null) {
      Q[O80] = A[O80];
    }
    if (A[H80] != null) {
      Q[H80] = A[H80];
    }
    return Q;
  }, "se_ProvidedContext");
  var oq4 = xA((A, B) => {
    let Q = {};
    let Z = 1;
    for (let G of A) {
      if (G === null) {
        continue;
      }
      let Y = rq4(G, B);
      Object.entries(Y).forEach(([I, W]) => {
        Q[`member.${Z}.${I}`] = W;
      });
      Z++;
    }
    return Q;
  }, "se_ProvidedContextsListType");
  var tq4 = xA((A, B) => {
    let Q = {};
    if (A[q80] != null) {
      Q[q80] = A[q80];
    }
    if (A[h80] != null) {
      Q[h80] = A[h80];
    }
    return Q;
  }, "se_Tag");
  var eq4 = xA((A, B) => {
    let Q = {};
    let Z = 1;
    for (let G of A) {
      if (G === null) {
        continue;
      }
      Q[`member.${Z}`] = G;
      Z++;
    }
    return Q;
  }, "se_tagKeyListType");
  var S32 = xA((A, B) => {
    let Q = {};
    let Z = 1;
    for (let G of A) {
      if (G === null) {
        continue;
      }
      let Y = tq4(G, B);
      Object.entries(Y).forEach(([I, W]) => {
        Q[`member.${Z}.${I}`] = W;
      });
      Z++;
    }
    return Q;
  }, "se_tagListType");
  var l80 = xA((A, B) => {
    let Q = {};
    if (A[K80] != null) {
      Q[K80] = lB.expectString(A[K80]);
    }
    if (A[MT] != null) {
      Q[MT] = lB.expectString(A[MT]);
    }
    return Q;
  }, "de_AssumedRoleUser");
  var AN4 = xA((A, B) => {
    let Q = {};
    if (A[jW] != null) {
      Q[jW] = Xr(A[jW], B);
    }
    if (A[LT] != null) {
      Q[LT] = l80(A[LT], B);
    }
    if (A[QU] != null) {
      Q[QU] = lB.strictParseInt32(A[QU]);
    }
    if (A[QV] != null) {
      Q[QV] = lB.expectString(A[QV]);
    }
    return Q;
  }, "de_AssumeRoleResponse");
  var BN4 = xA((A, B) => {
    let Q = {};
    if (A[jW] != null) {
      Q[jW] = Xr(A[jW], B);
    }
    if (A[LT] != null) {
      Q[LT] = l80(A[LT], B);
    }
    if (A[QU] != null) {
      Q[QU] = lB.strictParseInt32(A[QU]);
    }
    if (A[S80] != null) {
      Q[S80] = lB.expectString(A[S80]);
    }
    if (A[_80] != null) {
      Q[_80] = lB.expectString(A[_80]);
    }
    if (A[w80] != null) {
      Q[w80] = lB.expectString(A[w80]);
    }
    if (A[Gr] != null) {
      Q[Gr] = lB.expectString(A[Gr]);
    }
    if (A[L80] != null) {
      Q[L80] = lB.expectString(A[L80]);
    }
    if (A[QV] != null) {
      Q[QV] = lB.expectString(A[QV]);
    }
    return Q;
  }, "de_AssumeRoleWithSAMLResponse");
  var QN4 = xA((A, B) => {
    let Q = {};
    if (A[jW] != null) {
      Q[jW] = Xr(A[jW], B);
    }
    if (A[k80] != null) {
      Q[k80] = lB.expectString(A[k80]);
    }
    if (A[LT] != null) {
      Q[LT] = l80(A[LT], B);
    }
    if (A[QU] != null) {
      Q[QU] = lB.strictParseInt32(A[QU]);
    }
    if (A[P80] != null) {
      Q[P80] = lB.expectString(A[P80]);
    }
    if (A[Gr] != null) {
      Q[Gr] = lB.expectString(A[Gr]);
    }
    if (A[QV] != null) {
      Q[QV] = lB.expectString(A[QV]);
    }
    return Q;
  }, "de_AssumeRoleWithWebIdentityResponse");
  var ZN4 = xA((A, B) => {
    let Q = {};
    if (A[jW] != null) {
      Q[jW] = Xr(A[jW], B);
    }
    if (A[QV] != null) {
      Q[QV] = lB.expectString(A[QV]);
    }
    return Q;
  }, "de_AssumeRootResponse");
  var Xr = xA((A, B) => {
    let Q = {};
    if (A[Qr] != null) {
      Q[Qr] = lB.expectString(A[Qr]);
    }
    if (A[j80] != null) {
      Q[j80] = lB.expectString(A[j80]);
    }
    if (A[x80] != null) {
      Q[x80] = lB.expectString(A[x80]);
    }
    if (A[D80] != null) {
      Q[D80] = lB.expectNonNull(lB.parseRfc3339DateTimeWithOffset(A[D80]));
    }
    return Q;
  }, "de_Credentials");
  var GN4 = xA((A, B) => {
    let Q = {};
    if (A[z80] != null) {
      Q[z80] = lB.expectString(A[z80]);
    }
    return Q;
  }, "de_DecodeAuthorizationMessageResponse");
  var YN4 = xA((A, B) => {
    let Q = {};
    if (A[zZ] != null) {
      Q[zZ] = lB.expectString(A[zZ]);
    }
    return Q;
  }, "de_ExpiredTokenException");
  var IN4 = xA((A, B) => {
    let Q = {};
    if (A[$80] != null) {
      Q[$80] = lB.expectString(A[$80]);
    }
    if (A[MT] != null) {
      Q[MT] = lB.expectString(A[MT]);
    }
    return Q;
  }, "de_FederatedUser");
  var WN4 = xA((A, B) => {
    let Q = {};
    if (A[Zr] != null) {
      Q[Zr] = lB.expectString(A[Zr]);
    }
    return Q;
  }, "de_GetAccessKeyInfoResponse");
  var JN4 = xA((A, B) => {
    let Q = {};
    if (A[f80] != null) {
      Q[f80] = lB.expectString(A[f80]);
    }
    if (A[Zr] != null) {
      Q[Zr] = lB.expectString(A[Zr]);
    }
    if (A[MT] != null) {
      Q[MT] = lB.expectString(A[MT]);
    }
    return Q;
  }, "de_GetCallerIdentityResponse");
  var XN4 = xA((A, B) => {
    let Q = {};
    if (A[jW] != null) {
      Q[jW] = Xr(A[jW], B);
    }
    if (A[E80] != null) {
      Q[E80] = IN4(A[E80], B);
    }
    if (A[QU] != null) {
      Q[QU] = lB.strictParseInt32(A[QU]);
    }
    return Q;
  }, "de_GetFederationTokenResponse");
  var FN4 = xA((A, B) => {
    let Q = {};
    if (A[jW] != null) {
      Q[jW] = Xr(A[jW], B);
    }
    return Q;
  }, "de_GetSessionTokenResponse");
  var VN4 = xA((A, B) => {
    let Q = {};
    if (A[zZ] != null) {
      Q[zZ] = lB.expectString(A[zZ]);
    }
    return Q;
  }, "de_IDPCommunicationErrorException");
  var KN4 = xA((A, B) => {
    let Q = {};
    if (A[zZ] != null) {
      Q[zZ] = lB.expectString(A[zZ]);
    }
    return Q;
  }, "de_IDPRejectedClaimException");
  var HN4 = xA((A, B) => {
    let Q = {};
    if (A[zZ] != null) {
      Q[zZ] = lB.expectString(A[zZ]);
    }
    return Q;
  }, "de_InvalidAuthorizationMessageException");
  var zN4 = xA((A, B) => {
    let Q = {};
    if (A[zZ] != null) {
      Q[zZ] = lB.expectString(A[zZ]);
    }
    return Q;
  }, "de_InvalidIdentityTokenException");
  var DN4 = xA((A, B) => {
    let Q = {};
    if (A[zZ] != null) {
      Q[zZ] = lB.expectString(A[zZ]);
    }
    return Q;
  }, "de_MalformedPolicyDocumentException");
  var CN4 = xA((A, B) => {
    let Q = {};
    if (A[zZ] != null) {
      Q[zZ] = lB.expectString(A[zZ]);
    }
    return Q;
  }, "de_PackedPolicyTooLargeException");
  var UN4 = xA((A, B) => {
    let Q = {};
    if (A[zZ] != null) {
      Q[zZ] = lB.expectString(A[zZ]);
    }
    return Q;
  }, "de_RegionDisabledException");
  var pJ = xA(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var EN4 = lB.withBaseException(EL);
  var ST = xA(async (A, B, Q, Z, G) => {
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
    return new zq4.HttpRequest(X);
  }, "buildHttpRpcRequest");
  var jT = {
    "content-type": "application/x-www-form-urlencoded"
  };
  var yT = "2011-06-15";
  var kT = "Action";
  var Qr = "AccessKeyId";
  var $N4 = "AssumeRole";
  var K80 = "AssumedRoleId";
  var LT = "AssumedRoleUser";
  var wN4 = "AssumeRoleWithSAML";
  var qN4 = "AssumeRoleWithWebIdentity";
  var NN4 = "AssumeRoot";
  var Zr = "Account";
  var MT = "Arn";
  var Gr = "Audience";
  var jW = "Credentials";
  var H80 = "ContextAssertion";
  var LN4 = "DecodeAuthorizationMessage";
  var z80 = "DecodedMessage";
  var yW = "DurationSeconds";
  var D80 = "Expiration";
  var C80 = "ExternalId";
  var U80 = "EncodedMessage";
  var E80 = "FederatedUser";
  var $80 = "FederatedUserId";
  var MN4 = "GetAccessKeyInfo";
  var ON4 = "GetCallerIdentity";
  var RN4 = "GetFederationToken";
  var TN4 = "GetSessionToken";
  var w80 = "Issuer";
  var q80 = "Key";
  var N80 = "Name";
  var L80 = "NameQualifier";
  var AU = "Policy";
  var BU = "PolicyArns";
  var M80 = "PrincipalArn";
  var O80 = "ProviderArn";
  var R80 = "ProvidedContexts";
  var T80 = "ProviderId";
  var QU = "PackedPolicySize";
  var P80 = "Provider";
  var OT = "RoleArn";
  var Yr = "RoleSessionName";
  var S80 = "Subject";
  var j80 = "SecretAccessKey";
  var y80 = "SAMLAssertion";
  var k80 = "SubjectFromWebIdentityToken";
  var QV = "SourceIdentity";
  var Ir = "SerialNumber";
  var _80 = "SubjectType";
  var x80 = "SessionToken";
  var Wr = "Tags";
  var Jr = "TokenCode";
  var v80 = "TargetPrincipal";
  var F32 = "TaskPolicyArn";
  var b80 = "TransitiveTagKeys";
  var f80 = "UserId";
  var _T = "Version";
  var h80 = "Value";
  var g80 = "WebIdentityToken";
  var u80 = "arn";
  var zZ = "message";
  var xT = xA(A => Object.entries(A).map(([B, Q]) => lB.extendedEncodeURIComponent(B) + "=" + lB.extendedEncodeURIComponent(Q)).join("&"), "buildFormUrlencodedString");
  var PN4 = xA((A, B) => {
    if (B.Error?.Code !== undefined) {
      return B.Error.Code;
    }
    if (A.statusCode == 404) {
      return "NotFound";
    }
  }, "loadQueryErrorCode");
  var p80 = class extends lB.Command.classBuilder().ep(Hq4.commonParams).m(function (A, B, Q, Z) {
    return [TT.getSerdePlugin(Q, this.serialize, this.deserialize), RT.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSSecurityTokenServiceV20110615", "AssumeRole", {}).n("STSClient", "AssumeRoleCommand").f(undefined, w32).ser(Dq4).de(Mq4).build() {
    static {
      xA(this, "AssumeRoleCommand");
    }
  };
  var SN4 = iC();
  var j32 = class extends lB.Command.classBuilder().ep(SN4.commonParams).m(function (A, B, Q, Z) {
    return [TT.getSerdePlugin(Q, this.serialize, this.deserialize), RT.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSSecurityTokenServiceV20110615", "AssumeRoleWithSAML", {}).n("STSClient", "AssumeRoleWithSAMLCommand").f(q32, N32).ser(Cq4).de(Oq4).build() {
    static {
      xA(this, "AssumeRoleWithSAMLCommand");
    }
  };
  var jN4 = iC();
  var i80 = class extends lB.Command.classBuilder().ep(jN4.commonParams).m(function (A, B, Q, Z) {
    return [TT.getSerdePlugin(Q, this.serialize, this.deserialize), RT.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSSecurityTokenServiceV20110615", "AssumeRoleWithWebIdentity", {}).n("STSClient", "AssumeRoleWithWebIdentityCommand").f(L32, M32).ser(Uq4).de(Rq4).build() {
    static {
      xA(this, "AssumeRoleWithWebIdentityCommand");
    }
  };
  var yN4 = iC();
  var y32 = class extends lB.Command.classBuilder().ep(yN4.commonParams).m(function (A, B, Q, Z) {
    return [TT.getSerdePlugin(Q, this.serialize, this.deserialize), RT.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSSecurityTokenServiceV20110615", "AssumeRoot", {}).n("STSClient", "AssumeRootCommand").f(undefined, O32).ser(Eq4).de(Tq4).build() {
    static {
      xA(this, "AssumeRootCommand");
    }
  };
  var kN4 = iC();
  var k32 = class extends lB.Command.classBuilder().ep(kN4.commonParams).m(function (A, B, Q, Z) {
    return [TT.getSerdePlugin(Q, this.serialize, this.deserialize), RT.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSSecurityTokenServiceV20110615", "DecodeAuthorizationMessage", {}).n("STSClient", "DecodeAuthorizationMessageCommand").f(undefined, undefined).ser($q4).de(Pq4).build() {
    static {
      xA(this, "DecodeAuthorizationMessageCommand");
    }
  };
  var _N4 = iC();
  var _32 = class extends lB.Command.classBuilder().ep(_N4.commonParams).m(function (A, B, Q, Z) {
    return [TT.getSerdePlugin(Q, this.serialize, this.deserialize), RT.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSSecurityTokenServiceV20110615", "GetAccessKeyInfo", {}).n("STSClient", "GetAccessKeyInfoCommand").f(undefined, undefined).ser(wq4).de(Sq4).build() {
    static {
      xA(this, "GetAccessKeyInfoCommand");
    }
  };
  var xN4 = iC();
  var x32 = class extends lB.Command.classBuilder().ep(xN4.commonParams).m(function (A, B, Q, Z) {
    return [TT.getSerdePlugin(Q, this.serialize, this.deserialize), RT.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSSecurityTokenServiceV20110615", "GetCallerIdentity", {}).n("STSClient", "GetCallerIdentityCommand").f(undefined, undefined).ser(qq4).de(jq4).build() {
    static {
      xA(this, "GetCallerIdentityCommand");
    }
  };
  var vN4 = iC();
  var v32 = class extends lB.Command.classBuilder().ep(vN4.commonParams).m(function (A, B, Q, Z) {
    return [TT.getSerdePlugin(Q, this.serialize, this.deserialize), RT.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSSecurityTokenServiceV20110615", "GetFederationToken", {}).n("STSClient", "GetFederationTokenCommand").f(undefined, R32).ser(Nq4).de(yq4).build() {
    static {
      xA(this, "GetFederationTokenCommand");
    }
  };
  var bN4 = iC();
  var b32 = class extends lB.Command.classBuilder().ep(bN4.commonParams).m(function (A, B, Q, Z) {
    return [TT.getSerdePlugin(Q, this.serialize, this.deserialize), RT.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSSecurityTokenServiceV20110615", "GetSessionToken", {}).n("STSClient", "GetSessionTokenCommand").f(undefined, T32).ser(Lq4).de(kq4).build() {
    static {
      xA(this, "GetSessionTokenCommand");
    }
  };
  var fN4 = W51();
  var hN4 = {
    AssumeRoleCommand: p80,
    AssumeRoleWithSAMLCommand: j32,
    AssumeRoleWithWebIdentityCommand: i80,
    AssumeRootCommand: y32,
    DecodeAuthorizationMessageCommand: k32,
    GetAccessKeyInfoCommand: _32,
    GetCallerIdentityCommand: x32,
    GetFederationTokenCommand: v32,
    GetSessionTokenCommand: b32
  };
  var f32 = class extends fN4.STSClient {
    static {
      xA(this, "STS");
    }
  };
  lB.createAggregatedClient(hN4, f32);
  var gN4 = iC();
  var d80 = pC();
  var V32 = "us-east-1";
  var h32 = xA(A => {
    if (typeof A?.Arn === "string") {
      let B = A.Arn.split(":");
      if (B.length > 4 && B[4] !== "") {
        return B[4];
      }
    }
    return;
  }, "getAccountIdFromAssumedRoleUser");
  var g32 = xA(async (A, B, Q) => {
    let Z = typeof A === "function" ? await A() : A;
    let G = typeof B === "function" ? await B() : B;
    Q?.debug?.("@aws-sdk/client-sts::resolveRegion", "accepting first of:", `${Z} (provider)`, `${G} (parent client)`, `${V32} (STS default)`);
    return Z ?? G ?? V32;
  }, "resolveRegion");
  var uN4 = xA((A, B) => {
    let Q;
    let Z;
    return async (G, Y) => {
      Z = G;
      if (!Q) {
        let {
          logger: F = A?.parentClientConfig?.logger,
          region: V,
          requestHandler: K = A?.parentClientConfig?.requestHandler,
          credentialProviderLogger: H
        } = A;
        let z = await g32(V, A?.parentClientConfig?.region, H);
        let D = !u32(K);
        Q = new B({
          profile: A?.parentClientConfig?.profile,
          credentialDefaultProvider: xA(() => async () => Z, "credentialDefaultProvider"),
          region: z,
          requestHandler: D ? K : undefined,
          logger: F
        });
      }
      let {
        Credentials: I,
        AssumedRoleUser: W
      } = await Q.send(new p80(Y));
      if (!I || !I.AccessKeyId || !I.SecretAccessKey) {
        throw new Error(`Invalid response from STS.assumeRole call with role ${Y.RoleArn}`);
      }
      let J = h32(W);
      let X = {
        accessKeyId: I.AccessKeyId,
        secretAccessKey: I.SecretAccessKey,
        sessionToken: I.SessionToken,
        expiration: I.Expiration,
        ...(I.CredentialScope && {
          credentialScope: I.CredentialScope
        }),
        ...(J && {
          accountId: J
        })
      };
      d80.setCredentialFeature(X, "CREDENTIALS_STS_ASSUME_ROLE", "i");
      return X;
    };
  }, "getDefaultRoleAssumer");
  var mN4 = xA((A, B) => {
    let Q;
    return async Z => {
      if (!Q) {
        let {
          logger: J = A?.parentClientConfig?.logger,
          region: X,
          requestHandler: F = A?.parentClientConfig?.requestHandler,
          credentialProviderLogger: V
        } = A;
        let K = await g32(X, A?.parentClientConfig?.region, V);
        let H = !u32(F);
        Q = new B({
          profile: A?.parentClientConfig?.profile,
          region: K,
          requestHandler: H ? F : undefined,
          logger: J
        });
      }
      let {
        Credentials: G,
        AssumedRoleUser: Y
      } = await Q.send(new i80(Z));
      if (!G || !G.AccessKeyId || !G.SecretAccessKey) {
        throw new Error(`Invalid response from STS.assumeRoleWithWebIdentity call with role ${Z.RoleArn}`);
      }
      let I = h32(Y);
      let W = {
        accessKeyId: G.AccessKeyId,
        secretAccessKey: G.SecretAccessKey,
        sessionToken: G.SessionToken,
        expiration: G.Expiration,
        ...(G.CredentialScope && {
          credentialScope: G.CredentialScope
        }),
        ...(I && {
          accountId: I
        })
      };
      if (I) {
        d80.setCredentialFeature(W, "RESOLVED_ACCOUNT_ID", "T");
      }
      d80.setCredentialFeature(W, "CREDENTIALS_STS_ASSUME_ROLE_WEB_ID", "k");
      return W;
    };
  }, "getDefaultRoleAssumerWithWebIdentity");
  var u32 = xA(A => {
    return A?.metadata?.handlerProtocol === "h2";
  }, "isH2");
  var m32 = W51();
  var d32 = xA((A, B) => {
    if (!B) {
      return A;
    } else {
      return class Q extends A {
        static {
          xA(this, "CustomizableSTSClient");
        }
        constructor(Z) {
          super(Z);
          for (let G of B) {
            this.middlewareStack.use(G);
          }
        }
      };
    }
  }, "getCustomizableStsClientCtor");
  var c32 = xA((A = {}, B) => uN4(A, d32(m32.STSClient, B)), "getDefaultRoleAssumer");
  var l32 = xA((A = {}, B) => mN4(A, d32(m32.STSClient, B)), "getDefaultRoleAssumerWithWebIdentity");
  var dN4 = xA(A => B => A({
    roleAssumer: c32(B),
    roleAssumerWithWebIdentity: l32(B),
    ...B
  }), "decorateDefaultCredentialProvider");
}