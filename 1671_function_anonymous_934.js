(Tz8, N00) => {
  var {
    defineProperty: jU1,
    getOwnPropertyDescriptor: J_9,
    getOwnPropertyNames: X_9
  } = Object;
  var F_9 = Object.prototype.hasOwnProperty;
  var aB = (A, B) => jU1(A, "name", {
    value: B,
    configurable: true
  });
  var V_9 = (A, B) => {
    for (var Q in B) {
      jU1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var D00 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of X_9(B)) {
        if (!F_9.call(A, G) && G !== Q) {
          jU1(A, G, {
            get: () => B[G],
            enumerable: !(Z = J_9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var K_9 = (A, B, Q) => {
    D00(A, B, "default");
    return Q && D00(Q, B, "default");
  };
  var H_9 = A => D00(jU1({}, "__esModule", {
    value: true
  }), A);
  var U00 = {};
  V_9(U00, {
    AssumeRoleCommand: () => w00,
    AssumeRoleResponseFilterSensitiveLog: () => ZSA,
    AssumeRoleWithWebIdentityCommand: () => q00,
    AssumeRoleWithWebIdentityRequestFilterSensitiveLog: () => FSA,
    AssumeRoleWithWebIdentityResponseFilterSensitiveLog: () => VSA,
    ClientInputEndpointParameters: () => Yx9.ClientInputEndpointParameters,
    CredentialsFilterSensitiveLog: () => E00,
    ExpiredTokenException: () => GSA,
    IDPCommunicationErrorException: () => KSA,
    IDPRejectedClaimException: () => JSA,
    InvalidIdentityTokenException: () => XSA,
    MalformedPolicyDocumentException: () => YSA,
    PackedPolicyTooLargeException: () => ISA,
    RegionDisabledException: () => WSA,
    STS: () => LSA,
    STSServiceException: () => lR,
    decorateDefaultCredentialProvider: () => Jx9,
    getDefaultRoleAssumer: () => SSA,
    getDefaultRoleAssumerWithWebIdentity: () => jSA
  });
  N00.exports = H_9(U00);
  K_9(U00, t91(), N00.exports);
  var z_9 = V6();
  var D_9 = y6();
  var C_9 = S7();
  var U_9 = V6();
  var E_9 = e91();
  var QSA = V6();
  var $_9 = V6();
  var lR = class A extends $_9.ServiceException {
    static {
      aB(this, "STSServiceException");
    }
    constructor(B) {
      super(B);
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var E00 = aB(A => ({
    ...A,
    ...(A.SecretAccessKey && {
      SecretAccessKey: QSA.SENSITIVE_STRING
    })
  }), "CredentialsFilterSensitiveLog");
  var ZSA = aB(A => ({
    ...A,
    ...(A.Credentials && {
      Credentials: E00(A.Credentials)
    })
  }), "AssumeRoleResponseFilterSensitiveLog");
  var GSA = class A extends lR {
    static {
      aB(this, "ExpiredTokenException");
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
  var YSA = class A extends lR {
    static {
      aB(this, "MalformedPolicyDocumentException");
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
  var ISA = class A extends lR {
    static {
      aB(this, "PackedPolicyTooLargeException");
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
  var WSA = class A extends lR {
    static {
      aB(this, "RegionDisabledException");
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
  var JSA = class A extends lR {
    static {
      aB(this, "IDPRejectedClaimException");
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
  var XSA = class A extends lR {
    static {
      aB(this, "InvalidIdentityTokenException");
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
  var FSA = aB(A => ({
    ...A,
    ...(A.WebIdentityToken && {
      WebIdentityToken: QSA.SENSITIVE_STRING
    })
  }), "AssumeRoleWithWebIdentityRequestFilterSensitiveLog");
  var VSA = aB(A => ({
    ...A,
    ...(A.Credentials && {
      Credentials: E00(A.Credentials)
    })
  }), "AssumeRoleWithWebIdentityResponseFilterSensitiveLog");
  var KSA = class A extends lR {
    static {
      aB(this, "IDPCommunicationErrorException");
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
  var $00 = MW();
  var w_9 = jK();
  var C8 = V6();
  var q_9 = aB(async (A, B) => {
    let Q = ESA;
    let Z;
    Z = NSA({
      ...k_9(A, B),
      [wSA]: r_9,
      [qSA]: $SA
    });
    return USA(B, Q, "/", undefined, Z);
  }, "se_AssumeRoleCommand");
  var N_9 = aB(async (A, B) => {
    let Q = ESA;
    let Z;
    Z = NSA({
      ...__9(A, B),
      [wSA]: o_9,
      [qSA]: $SA
    });
    return USA(B, Q, "/", undefined, Z);
  }, "se_AssumeRoleWithWebIdentityCommand");
  var L_9 = aB(async (A, B) => {
    if (A.statusCode >= 300) {
      return HSA(A, B);
    }
    let Q = await $00.parseXmlBody(A.body, B);
    let Z = {};
    Z = u_9(Q.AssumeRoleResult, B);
    return {
      $metadata: pR(A),
      ...Z
    };
  }, "de_AssumeRoleCommand");
  var M_9 = aB(async (A, B) => {
    if (A.statusCode >= 300) {
      return HSA(A, B);
    }
    let Q = await $00.parseXmlBody(A.body, B);
    let Z = {};
    Z = m_9(Q.AssumeRoleWithWebIdentityResult, B);
    return {
      $metadata: pR(A),
      ...Z
    };
  }, "de_AssumeRoleWithWebIdentityCommand");
  var HSA = aB(async (A, B) => {
    let Q = {
      ...A,
      body: await $00.parseXmlErrorBody(A.body, B)
    };
    let Z = t_9(A, Q.body);
    switch (Z) {
      case "ExpiredTokenException":
      case "com.amazonaws.sts#ExpiredTokenException":
        throw await O_9(Q, B);
      case "MalformedPolicyDocument":
      case "com.amazonaws.sts#MalformedPolicyDocumentException":
        throw await S_9(Q, B);
      case "PackedPolicyTooLarge":
      case "com.amazonaws.sts#PackedPolicyTooLargeException":
        throw await j_9(Q, B);
      case "RegionDisabledException":
      case "com.amazonaws.sts#RegionDisabledException":
        throw await y_9(Q, B);
      case "IDPCommunicationError":
      case "com.amazonaws.sts#IDPCommunicationErrorException":
        throw await R_9(Q, B);
      case "IDPRejectedClaim":
      case "com.amazonaws.sts#IDPRejectedClaimException":
        throw await T_9(Q, B);
      case "InvalidIdentityToken":
      case "com.amazonaws.sts#InvalidIdentityTokenException":
        throw await P_9(Q, B);
      default:
        let G = Q.body;
        return s_9({
          output: A,
          parsedBody: G.Error,
          errorCode: Z
        });
    }
  }, "de_CommandError");
  var O_9 = aB(async (A, B) => {
    let Q = A.body;
    let Z = d_9(Q.Error, B);
    let G = new GSA({
      $metadata: pR(A),
      ...Z
    });
    return C8.decorateServiceException(G, Q);
  }, "de_ExpiredTokenExceptionRes");
  var R_9 = aB(async (A, B) => {
    let Q = A.body;
    let Z = c_9(Q.Error, B);
    let G = new KSA({
      $metadata: pR(A),
      ...Z
    });
    return C8.decorateServiceException(G, Q);
  }, "de_IDPCommunicationErrorExceptionRes");
  var T_9 = aB(async (A, B) => {
    let Q = A.body;
    let Z = l_9(Q.Error, B);
    let G = new JSA({
      $metadata: pR(A),
      ...Z
    });
    return C8.decorateServiceException(G, Q);
  }, "de_IDPRejectedClaimExceptionRes");
  var P_9 = aB(async (A, B) => {
    let Q = A.body;
    let Z = p_9(Q.Error, B);
    let G = new XSA({
      $metadata: pR(A),
      ...Z
    });
    return C8.decorateServiceException(G, Q);
  }, "de_InvalidIdentityTokenExceptionRes");
  var S_9 = aB(async (A, B) => {
    let Q = A.body;
    let Z = i_9(Q.Error, B);
    let G = new YSA({
      $metadata: pR(A),
      ...Z
    });
    return C8.decorateServiceException(G, Q);
  }, "de_MalformedPolicyDocumentExceptionRes");
  var j_9 = aB(async (A, B) => {
    let Q = A.body;
    let Z = n_9(Q.Error, B);
    let G = new ISA({
      $metadata: pR(A),
      ...Z
    });
    return C8.decorateServiceException(G, Q);
  }, "de_PackedPolicyTooLargeExceptionRes");
  var y_9 = aB(async (A, B) => {
    let Q = A.body;
    let Z = a_9(Q.Error, B);
    let G = new WSA({
      $metadata: pR(A),
      ...Z
    });
    return C8.decorateServiceException(G, Q);
  }, "de_RegionDisabledExceptionRes");
  var k_9 = aB((A, B) => {
    let Q = {};
    if (A[vn] != null) {
      Q[vn] = A[vn];
    }
    if (A[bn] != null) {
      Q[bn] = A[bn];
    }
    if (A[_n] != null) {
      let Z = zSA(A[_n], B);
      if (A[_n]?.length === 0) {
        Q.PolicyArns = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `PolicyArns.${G}`;
        Q[I] = Y;
      });
    }
    if (A[kn] != null) {
      Q[kn] = A[kn];
    }
    if (A[yn] != null) {
      Q[yn] = A[yn];
    }
    if (A[X00] != null) {
      let Z = g_9(A[X00], B);
      if (A[X00]?.length === 0) {
        Q.Tags = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `Tags.${G}`;
        Q[I] = Y;
      });
    }
    if (A[V00] != null) {
      let Z = h_9(A[V00], B);
      if (A[V00]?.length === 0) {
        Q.TransitiveTagKeys = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `TransitiveTagKeys.${G}`;
        Q[I] = Y;
      });
    }
    if (A[e10] != null) {
      Q[e10] = A[e10];
    }
    if (A[W00] != null) {
      Q[W00] = A[W00];
    }
    if (A[F00] != null) {
      Q[F00] = A[F00];
    }
    if (A[cR] != null) {
      Q[cR] = A[cR];
    }
    if (A[Q00] != null) {
      let Z = b_9(A[Q00], B);
      if (A[Q00]?.length === 0) {
        Q.ProvidedContexts = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `ProvidedContexts.${G}`;
        Q[I] = Y;
      });
    }
    return Q;
  }, "se_AssumeRoleRequest");
  var __9 = aB((A, B) => {
    let Q = {};
    if (A[vn] != null) {
      Q[vn] = A[vn];
    }
    if (A[bn] != null) {
      Q[bn] = A[bn];
    }
    if (A[H00] != null) {
      Q[H00] = A[H00];
    }
    if (A[Z00] != null) {
      Q[Z00] = A[Z00];
    }
    if (A[_n] != null) {
      let Z = zSA(A[_n], B);
      if (A[_n]?.length === 0) {
        Q.PolicyArns = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `PolicyArns.${G}`;
        Q[I] = Y;
      });
    }
    if (A[kn] != null) {
      Q[kn] = A[kn];
    }
    if (A[yn] != null) {
      Q[yn] = A[yn];
    }
    return Q;
  }, "se_AssumeRoleWithWebIdentityRequest");
  var zSA = aB((A, B) => {
    let Q = {};
    let Z = 1;
    for (let G of A) {
      if (G === null) {
        continue;
      }
      let Y = x_9(G, B);
      Object.entries(Y).forEach(([I, W]) => {
        Q[`member.${Z}.${I}`] = W;
      });
      Z++;
    }
    return Q;
  }, "se_policyDescriptorListType");
  var x_9 = aB((A, B) => {
    let Q = {};
    if (A[z00] != null) {
      Q[z00] = A[z00];
    }
    return Q;
  }, "se_PolicyDescriptorType");
  var v_9 = aB((A, B) => {
    let Q = {};
    if (A[B00] != null) {
      Q[B00] = A[B00];
    }
    if (A[o10] != null) {
      Q[o10] = A[o10];
    }
    return Q;
  }, "se_ProvidedContext");
  var b_9 = aB((A, B) => {
    let Q = {};
    let Z = 1;
    for (let G of A) {
      if (G === null) {
        continue;
      }
      let Y = v_9(G, B);
      Object.entries(Y).forEach(([I, W]) => {
        Q[`member.${Z}.${I}`] = W;
      });
      Z++;
    }
    return Q;
  }, "se_ProvidedContextsListType");
  var f_9 = aB((A, B) => {
    let Q = {};
    if (A[A00] != null) {
      Q[A00] = A[A00];
    }
    if (A[K00] != null) {
      Q[K00] = A[K00];
    }
    return Q;
  }, "se_Tag");
  var h_9 = aB((A, B) => {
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
  var g_9 = aB((A, B) => {
    let Q = {};
    let Z = 1;
    for (let G of A) {
      if (G === null) {
        continue;
      }
      let Y = f_9(G, B);
      Object.entries(Y).forEach(([I, W]) => {
        Q[`member.${Z}.${I}`] = W;
      });
      Z++;
    }
    return Q;
  }, "se_tagListType");
  var DSA = aB((A, B) => {
    let Q = {};
    if (A[a10] != null) {
      Q[a10] = C8.expectString(A[a10]);
    }
    if (A[s10] != null) {
      Q[s10] = C8.expectString(A[s10]);
    }
    return Q;
  }, "de_AssumedRoleUser");
  var u_9 = aB((A, B) => {
    let Q = {};
    if (A[jn] != null) {
      Q[jn] = CSA(A[jn], B);
    }
    if (A[Sn] != null) {
      Q[Sn] = DSA(A[Sn], B);
    }
    if (A[xn] != null) {
      Q[xn] = C8.strictParseInt32(A[xn]);
    }
    if (A[cR] != null) {
      Q[cR] = C8.expectString(A[cR]);
    }
    return Q;
  }, "de_AssumeRoleResponse");
  var m_9 = aB((A, B) => {
    let Q = {};
    if (A[jn] != null) {
      Q[jn] = CSA(A[jn], B);
    }
    if (A[I00] != null) {
      Q[I00] = C8.expectString(A[I00]);
    }
    if (A[Sn] != null) {
      Q[Sn] = DSA(A[Sn], B);
    }
    if (A[xn] != null) {
      Q[xn] = C8.strictParseInt32(A[xn]);
    }
    if (A[G00] != null) {
      Q[G00] = C8.expectString(A[G00]);
    }
    if (A[r10] != null) {
      Q[r10] = C8.expectString(A[r10]);
    }
    if (A[cR] != null) {
      Q[cR] = C8.expectString(A[cR]);
    }
    return Q;
  }, "de_AssumeRoleWithWebIdentityResponse");
  var CSA = aB((A, B) => {
    let Q = {};
    if (A[n10] != null) {
      Q[n10] = C8.expectString(A[n10]);
    }
    if (A[Y00] != null) {
      Q[Y00] = C8.expectString(A[Y00]);
    }
    if (A[J00] != null) {
      Q[J00] = C8.expectString(A[J00]);
    }
    if (A[t10] != null) {
      Q[t10] = C8.expectNonNull(C8.parseRfc3339DateTimeWithOffset(A[t10]));
    }
    return Q;
  }, "de_Credentials");
  var d_9 = aB((A, B) => {
    let Q = {};
    if (A[AY] != null) {
      Q[AY] = C8.expectString(A[AY]);
    }
    return Q;
  }, "de_ExpiredTokenException");
  var c_9 = aB((A, B) => {
    let Q = {};
    if (A[AY] != null) {
      Q[AY] = C8.expectString(A[AY]);
    }
    return Q;
  }, "de_IDPCommunicationErrorException");
  var l_9 = aB((A, B) => {
    let Q = {};
    if (A[AY] != null) {
      Q[AY] = C8.expectString(A[AY]);
    }
    return Q;
  }, "de_IDPRejectedClaimException");
  var p_9 = aB((A, B) => {
    let Q = {};
    if (A[AY] != null) {
      Q[AY] = C8.expectString(A[AY]);
    }
    return Q;
  }, "de_InvalidIdentityTokenException");
  var i_9 = aB((A, B) => {
    let Q = {};
    if (A[AY] != null) {
      Q[AY] = C8.expectString(A[AY]);
    }
    return Q;
  }, "de_MalformedPolicyDocumentException");
  var n_9 = aB((A, B) => {
    let Q = {};
    if (A[AY] != null) {
      Q[AY] = C8.expectString(A[AY]);
    }
    return Q;
  }, "de_PackedPolicyTooLargeException");
  var a_9 = aB((A, B) => {
    let Q = {};
    if (A[AY] != null) {
      Q[AY] = C8.expectString(A[AY]);
    }
    return Q;
  }, "de_RegionDisabledException");
  var pR = aB(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var s_9 = C8.withBaseException(lR);
  var USA = aB(async (A, B, Q, Z, G) => {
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
    return new w_9.HttpRequest(X);
  }, "buildHttpRpcRequest");
  var ESA = {
    "content-type": "application/x-www-form-urlencoded"
  };
  var $SA = "2011-06-15";
  var wSA = "Action";
  var n10 = "AccessKeyId";
  var r_9 = "AssumeRole";
  var a10 = "AssumedRoleId";
  var Sn = "AssumedRoleUser";
  var o_9 = "AssumeRoleWithWebIdentity";
  var s10 = "Arn";
  var r10 = "Audience";
  var jn = "Credentials";
  var o10 = "ContextAssertion";
  var yn = "DurationSeconds";
  var t10 = "Expiration";
  var e10 = "ExternalId";
  var A00 = "Key";
  var kn = "Policy";
  var _n = "PolicyArns";
  var B00 = "ProviderArn";
  var Q00 = "ProvidedContexts";
  var Z00 = "ProviderId";
  var xn = "PackedPolicySize";
  var G00 = "Provider";
  var vn = "RoleArn";
  var bn = "RoleSessionName";
  var Y00 = "SecretAccessKey";
  var I00 = "SubjectFromWebIdentityToken";
  var cR = "SourceIdentity";
  var W00 = "SerialNumber";
  var J00 = "SessionToken";
  var X00 = "Tags";
  var F00 = "TokenCode";
  var V00 = "TransitiveTagKeys";
  var qSA = "Version";
  var K00 = "Value";
  var H00 = "WebIdentityToken";
  var z00 = "arn";
  var AY = "message";
  var NSA = aB(A => Object.entries(A).map(([B, Q]) => C8.extendedEncodeURIComponent(B) + "=" + C8.extendedEncodeURIComponent(Q)).join("&"), "buildFormUrlencodedString");
  var t_9 = aB((A, B) => {
    if (B.Error?.Code !== undefined) {
      return B.Error.Code;
    }
    if (A.statusCode == 404) {
      return "NotFound";
    }
  }, "loadQueryErrorCode");
  var w00 = class extends U_9.Command.classBuilder().ep(E_9.commonParams).m(function (A, B, Q, Z) {
    return [C_9.getSerdePlugin(Q, this.serialize, this.deserialize), D_9.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSSecurityTokenServiceV20110615", "AssumeRole", {}).n("STSClient", "AssumeRoleCommand").f(undefined, ZSA).ser(q_9).de(L_9).build() {
    static {
      aB(this, "AssumeRoleCommand");
    }
  };
  var e_9 = y6();
  var Ax9 = S7();
  var Bx9 = V6();
  var Qx9 = e91();
  var q00 = class extends Bx9.Command.classBuilder().ep(Qx9.commonParams).m(function (A, B, Q, Z) {
    return [Ax9.getSerdePlugin(Q, this.serialize, this.deserialize), e_9.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSSecurityTokenServiceV20110615", "AssumeRoleWithWebIdentity", {}).n("STSClient", "AssumeRoleWithWebIdentityCommand").f(FSA, VSA).ser(N_9).de(M_9).build() {
    static {
      aB(this, "AssumeRoleWithWebIdentityCommand");
    }
  };
  var Zx9 = t91();
  var Gx9 = {
    AssumeRoleCommand: w00,
    AssumeRoleWithWebIdentityCommand: q00
  };
  var LSA = class extends Zx9.STSClient {
    static {
      aB(this, "STS");
    }
  };
  z_9.createAggregatedClient(Gx9, LSA);
  var Yx9 = e91();
  var C00 = k$();
  var BSA = "us-east-1";
  var MSA = aB(A => {
    if (typeof A?.Arn === "string") {
      let B = A.Arn.split(":");
      if (B.length > 4 && B[4] !== "") {
        return B[4];
      }
    }
    return;
  }, "getAccountIdFromAssumedRoleUser");
  var OSA = aB(async (A, B, Q) => {
    let Z = typeof A === "function" ? await A() : A;
    let G = typeof B === "function" ? await B() : B;
    Q?.debug?.("@aws-sdk/client-sts::resolveRegion", "accepting first of:", `${Z} (provider)`, `${G} (parent client)`, `${BSA} (STS default)`);
    return Z ?? G ?? BSA;
  }, "resolveRegion");
  var Ix9 = aB((A, B) => {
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
        let z = await OSA(V, A?.parentClientConfig?.region, H);
        let D = !RSA(K);
        Q = new B({
          profile: A?.parentClientConfig?.profile,
          credentialDefaultProvider: aB(() => async () => Z, "credentialDefaultProvider"),
          region: z,
          requestHandler: D ? K : undefined,
          logger: F
        });
      }
      let {
        Credentials: I,
        AssumedRoleUser: W
      } = await Q.send(new w00(Y));
      if (!I || !I.AccessKeyId || !I.SecretAccessKey) {
        throw new Error(`Invalid response from STS.assumeRole call with role ${Y.RoleArn}`);
      }
      let J = MSA(W);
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
      C00.setCredentialFeature(X, "CREDENTIALS_STS_ASSUME_ROLE", "i");
      return X;
    };
  }, "getDefaultRoleAssumer");
  var Wx9 = aB((A, B) => {
    let Q;
    return async Z => {
      if (!Q) {
        let {
          logger: J = A?.parentClientConfig?.logger,
          region: X,
          requestHandler: F = A?.parentClientConfig?.requestHandler,
          credentialProviderLogger: V
        } = A;
        let K = await OSA(X, A?.parentClientConfig?.region, V);
        let H = !RSA(F);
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
      } = await Q.send(new q00(Z));
      if (!G || !G.AccessKeyId || !G.SecretAccessKey) {
        throw new Error(`Invalid response from STS.assumeRoleWithWebIdentity call with role ${Z.RoleArn}`);
      }
      let I = MSA(Y);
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
        C00.setCredentialFeature(W, "RESOLVED_ACCOUNT_ID", "T");
      }
      C00.setCredentialFeature(W, "CREDENTIALS_STS_ASSUME_ROLE_WEB_ID", "k");
      return W;
    };
  }, "getDefaultRoleAssumerWithWebIdentity");
  var RSA = aB(A => {
    return A?.metadata?.handlerProtocol === "h2";
  }, "isH2");
  var TSA = t91();
  var PSA = aB((A, B) => {
    if (!B) {
      return A;
    } else {
      return class Q extends A {
        static {
          aB(this, "CustomizableSTSClient");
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
  var SSA = aB((A = {}, B) => Ix9(A, PSA(TSA.STSClient, B)), "getDefaultRoleAssumer");
  var jSA = aB((A = {}, B) => Wx9(A, PSA(TSA.STSClient, B)), "getDefaultRoleAssumerWithWebIdentity");
  var Jx9 = aB(A => B => A({
    roleAssumer: SSA(B),
    roleAssumerWithWebIdentity: jSA(B),
    ...B
  }), "decorateDefaultCredentialProvider");
}