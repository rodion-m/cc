($P8, dG0) => {
  var {
    defineProperty: $M1,
    getOwnPropertyDescriptor: Hd4,
    getOwnPropertyNames: zd4
  } = Object;
  var Dd4 = Object.prototype.hasOwnProperty;
  var tB = (A, B) => $M1(A, "name", {
    value: B,
    configurable: true
  });
  var Cd4 = (A, B) => {
    for (var Q in B) {
      $M1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var vG0 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of zd4(B)) {
        if (!Dd4.call(A, G) && G !== Q) {
          $M1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Hd4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Ud4 = (A, B, Q) => {
    vG0(A, B, "default");
    return Q && vG0(Q, B, "default");
  };
  var Ed4 = A => vG0($M1({}, "__esModule", {
    value: true
  }), A);
  var fG0 = {};
  Cd4(fG0, {
    AssumeRoleCommand: () => uG0,
    AssumeRoleResponseFilterSensitiveLog: () => GE2,
    AssumeRoleWithWebIdentityCommand: () => mG0,
    AssumeRoleWithWebIdentityRequestFilterSensitiveLog: () => VE2,
    AssumeRoleWithWebIdentityResponseFilterSensitiveLog: () => KE2,
    ClientInputEndpointParameters: () => Fc4.ClientInputEndpointParameters,
    CredentialsFilterSensitiveLog: () => hG0,
    ExpiredTokenException: () => YE2,
    IDPCommunicationErrorException: () => HE2,
    IDPRejectedClaimException: () => XE2,
    InvalidIdentityTokenException: () => FE2,
    MalformedPolicyDocumentException: () => IE2,
    PackedPolicyTooLargeException: () => WE2,
    RegionDisabledException: () => JE2,
    STS: () => ME2,
    STSServiceException: () => iT,
    decorateDefaultCredentialProvider: () => Hc4,
    getDefaultRoleAssumer: () => jE2,
    getDefaultRoleAssumerWithWebIdentity: () => yE2
  });
  dG0.exports = Ed4(fG0);
  Ud4(fG0, A81(), dG0.exports);
  var $d4 = k5();
  var wd4 = y6();
  var qd4 = S7();
  var Nd4 = k5();
  var Ld4 = B81();
  var ZE2 = k5();
  var Md4 = k5();
  var iT = class A extends Md4.ServiceException {
    static {
      tB(this, "STSServiceException");
    }
    constructor(B) {
      super(B);
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var hG0 = tB(A => ({
    ...A,
    ...(A.SecretAccessKey && {
      SecretAccessKey: ZE2.SENSITIVE_STRING
    })
  }), "CredentialsFilterSensitiveLog");
  var GE2 = tB(A => ({
    ...A,
    ...(A.Credentials && {
      Credentials: hG0(A.Credentials)
    })
  }), "AssumeRoleResponseFilterSensitiveLog");
  var YE2 = class A extends iT {
    static {
      tB(this, "ExpiredTokenException");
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
  var IE2 = class A extends iT {
    static {
      tB(this, "MalformedPolicyDocumentException");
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
  var WE2 = class A extends iT {
    static {
      tB(this, "PackedPolicyTooLargeException");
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
  var JE2 = class A extends iT {
    static {
      tB(this, "RegionDisabledException");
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
  var XE2 = class A extends iT {
    static {
      tB(this, "IDPRejectedClaimException");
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
  var FE2 = class A extends iT {
    static {
      tB(this, "InvalidIdentityTokenException");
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
  var VE2 = tB(A => ({
    ...A,
    ...(A.WebIdentityToken && {
      WebIdentityToken: ZE2.SENSITIVE_STRING
    })
  }), "AssumeRoleWithWebIdentityRequestFilterSensitiveLog");
  var KE2 = tB(A => ({
    ...A,
    ...(A.Credentials && {
      Credentials: hG0(A.Credentials)
    })
  }), "AssumeRoleWithWebIdentityResponseFilterSensitiveLog");
  var HE2 = class A extends iT {
    static {
      tB(this, "IDPCommunicationErrorException");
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
  var gG0 = iK();
  var Od4 = bz();
  var N8 = k5();
  var Rd4 = tB(async (A, B) => {
    let Q = $E2;
    let Z;
    Z = LE2({
      ...fd4(A, B),
      [qE2]: Bc4,
      [NE2]: wE2
    });
    return EE2(B, Q, "/", undefined, Z);
  }, "se_AssumeRoleCommand");
  var Td4 = tB(async (A, B) => {
    let Q = $E2;
    let Z;
    Z = LE2({
      ...hd4(A, B),
      [qE2]: Qc4,
      [NE2]: wE2
    });
    return EE2(B, Q, "/", undefined, Z);
  }, "se_AssumeRoleWithWebIdentityCommand");
  var Pd4 = tB(async (A, B) => {
    if (A.statusCode >= 300) {
      return zE2(A, B);
    }
    let Q = await gG0.parseXmlBody(A.body, B);
    let Z = {};
    Z = pd4(Q.AssumeRoleResult, B);
    return {
      $metadata: nT(A),
      ...Z
    };
  }, "de_AssumeRoleCommand");
  var Sd4 = tB(async (A, B) => {
    if (A.statusCode >= 300) {
      return zE2(A, B);
    }
    let Q = await gG0.parseXmlBody(A.body, B);
    let Z = {};
    Z = id4(Q.AssumeRoleWithWebIdentityResult, B);
    return {
      $metadata: nT(A),
      ...Z
    };
  }, "de_AssumeRoleWithWebIdentityCommand");
  var zE2 = tB(async (A, B) => {
    let Q = {
      ...A,
      body: await gG0.parseXmlErrorBody(A.body, B)
    };
    let Z = Zc4(A, Q.body);
    switch (Z) {
      case "ExpiredTokenException":
      case "com.amazonaws.sts#ExpiredTokenException":
        throw await jd4(Q, B);
      case "MalformedPolicyDocument":
      case "com.amazonaws.sts#MalformedPolicyDocumentException":
        throw await xd4(Q, B);
      case "PackedPolicyTooLarge":
      case "com.amazonaws.sts#PackedPolicyTooLargeException":
        throw await vd4(Q, B);
      case "RegionDisabledException":
      case "com.amazonaws.sts#RegionDisabledException":
        throw await bd4(Q, B);
      case "IDPCommunicationError":
      case "com.amazonaws.sts#IDPCommunicationErrorException":
        throw await yd4(Q, B);
      case "IDPRejectedClaim":
      case "com.amazonaws.sts#IDPRejectedClaimException":
        throw await kd4(Q, B);
      case "InvalidIdentityToken":
      case "com.amazonaws.sts#InvalidIdentityTokenException":
        throw await _d4(Q, B);
      default:
        let G = Q.body;
        return Ac4({
          output: A,
          parsedBody: G.Error,
          errorCode: Z
        });
    }
  }, "de_CommandError");
  var jd4 = tB(async (A, B) => {
    let Q = A.body;
    let Z = nd4(Q.Error, B);
    let G = new YE2({
      $metadata: nT(A),
      ...Z
    });
    return N8.decorateServiceException(G, Q);
  }, "de_ExpiredTokenExceptionRes");
  var yd4 = tB(async (A, B) => {
    let Q = A.body;
    let Z = ad4(Q.Error, B);
    let G = new HE2({
      $metadata: nT(A),
      ...Z
    });
    return N8.decorateServiceException(G, Q);
  }, "de_IDPCommunicationErrorExceptionRes");
  var kd4 = tB(async (A, B) => {
    let Q = A.body;
    let Z = sd4(Q.Error, B);
    let G = new XE2({
      $metadata: nT(A),
      ...Z
    });
    return N8.decorateServiceException(G, Q);
  }, "de_IDPRejectedClaimExceptionRes");
  var _d4 = tB(async (A, B) => {
    let Q = A.body;
    let Z = rd4(Q.Error, B);
    let G = new FE2({
      $metadata: nT(A),
      ...Z
    });
    return N8.decorateServiceException(G, Q);
  }, "de_InvalidIdentityTokenExceptionRes");
  var xd4 = tB(async (A, B) => {
    let Q = A.body;
    let Z = od4(Q.Error, B);
    let G = new IE2({
      $metadata: nT(A),
      ...Z
    });
    return N8.decorateServiceException(G, Q);
  }, "de_MalformedPolicyDocumentExceptionRes");
  var vd4 = tB(async (A, B) => {
    let Q = A.body;
    let Z = td4(Q.Error, B);
    let G = new WE2({
      $metadata: nT(A),
      ...Z
    });
    return N8.decorateServiceException(G, Q);
  }, "de_PackedPolicyTooLargeExceptionRes");
  var bd4 = tB(async (A, B) => {
    let Q = A.body;
    let Z = ed4(Q.Error, B);
    let G = new JE2({
      $metadata: nT(A),
      ...Z
    });
    return N8.decorateServiceException(G, Q);
  }, "de_RegionDisabledExceptionRes");
  var fd4 = tB((A, B) => {
    let Q = {};
    if (A[or] != null) {
      Q[or] = A[or];
    }
    if (A[tr] != null) {
      Q[tr] = A[tr];
    }
    if (A[sr] != null) {
      let Z = DE2(A[sr], B);
      if (A[sr]?.length === 0) {
        Q.PolicyArns = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `PolicyArns.${G}`;
        Q[I] = Y;
      });
    }
    if (A[ar] != null) {
      Q[ar] = A[ar];
    }
    if (A[nr] != null) {
      Q[nr] = A[nr];
    }
    if (A[SG0] != null) {
      let Z = ld4(A[SG0], B);
      if (A[SG0]?.length === 0) {
        Q.Tags = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `Tags.${G}`;
        Q[I] = Y;
      });
    }
    if (A[yG0] != null) {
      let Z = cd4(A[yG0], B);
      if (A[yG0]?.length === 0) {
        Q.TransitiveTagKeys = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `TransitiveTagKeys.${G}`;
        Q[I] = Y;
      });
    }
    if (A[$G0] != null) {
      Q[$G0] = A[$G0];
    }
    if (A[TG0] != null) {
      Q[TG0] = A[TG0];
    }
    if (A[jG0] != null) {
      Q[jG0] = A[jG0];
    }
    if (A[pT] != null) {
      Q[pT] = A[pT];
    }
    if (A[NG0] != null) {
      let Z = md4(A[NG0], B);
      if (A[NG0]?.length === 0) {
        Q.ProvidedContexts = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `ProvidedContexts.${G}`;
        Q[I] = Y;
      });
    }
    return Q;
  }, "se_AssumeRoleRequest");
  var hd4 = tB((A, B) => {
    let Q = {};
    if (A[or] != null) {
      Q[or] = A[or];
    }
    if (A[tr] != null) {
      Q[tr] = A[tr];
    }
    if (A[_G0] != null) {
      Q[_G0] = A[_G0];
    }
    if (A[LG0] != null) {
      Q[LG0] = A[LG0];
    }
    if (A[sr] != null) {
      let Z = DE2(A[sr], B);
      if (A[sr]?.length === 0) {
        Q.PolicyArns = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `PolicyArns.${G}`;
        Q[I] = Y;
      });
    }
    if (A[ar] != null) {
      Q[ar] = A[ar];
    }
    if (A[nr] != null) {
      Q[nr] = A[nr];
    }
    return Q;
  }, "se_AssumeRoleWithWebIdentityRequest");
  var DE2 = tB((A, B) => {
    let Q = {};
    let Z = 1;
    for (let G of A) {
      if (G === null) {
        continue;
      }
      let Y = gd4(G, B);
      Object.entries(Y).forEach(([I, W]) => {
        Q[`member.${Z}.${I}`] = W;
      });
      Z++;
    }
    return Q;
  }, "se_policyDescriptorListType");
  var gd4 = tB((A, B) => {
    let Q = {};
    if (A[xG0] != null) {
      Q[xG0] = A[xG0];
    }
    return Q;
  }, "se_PolicyDescriptorType");
  var ud4 = tB((A, B) => {
    let Q = {};
    if (A[qG0] != null) {
      Q[qG0] = A[qG0];
    }
    if (A[UG0] != null) {
      Q[UG0] = A[UG0];
    }
    return Q;
  }, "se_ProvidedContext");
  var md4 = tB((A, B) => {
    let Q = {};
    let Z = 1;
    for (let G of A) {
      if (G === null) {
        continue;
      }
      let Y = ud4(G, B);
      Object.entries(Y).forEach(([I, W]) => {
        Q[`member.${Z}.${I}`] = W;
      });
      Z++;
    }
    return Q;
  }, "se_ProvidedContextsListType");
  var dd4 = tB((A, B) => {
    let Q = {};
    if (A[wG0] != null) {
      Q[wG0] = A[wG0];
    }
    if (A[kG0] != null) {
      Q[kG0] = A[kG0];
    }
    return Q;
  }, "se_Tag");
  var cd4 = tB((A, B) => {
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
  var ld4 = tB((A, B) => {
    let Q = {};
    let Z = 1;
    for (let G of A) {
      if (G === null) {
        continue;
      }
      let Y = dd4(G, B);
      Object.entries(Y).forEach(([I, W]) => {
        Q[`member.${Z}.${I}`] = W;
      });
      Z++;
    }
    return Q;
  }, "se_tagListType");
  var CE2 = tB((A, B) => {
    let Q = {};
    if (A[zG0] != null) {
      Q[zG0] = N8.expectString(A[zG0]);
    }
    if (A[DG0] != null) {
      Q[DG0] = N8.expectString(A[DG0]);
    }
    return Q;
  }, "de_AssumedRoleUser");
  var pd4 = tB((A, B) => {
    let Q = {};
    if (A[ir] != null) {
      Q[ir] = UE2(A[ir], B);
    }
    if (A[pr] != null) {
      Q[pr] = CE2(A[pr], B);
    }
    if (A[rr] != null) {
      Q[rr] = N8.strictParseInt32(A[rr]);
    }
    if (A[pT] != null) {
      Q[pT] = N8.expectString(A[pT]);
    }
    return Q;
  }, "de_AssumeRoleResponse");
  var id4 = tB((A, B) => {
    let Q = {};
    if (A[ir] != null) {
      Q[ir] = UE2(A[ir], B);
    }
    if (A[RG0] != null) {
      Q[RG0] = N8.expectString(A[RG0]);
    }
    if (A[pr] != null) {
      Q[pr] = CE2(A[pr], B);
    }
    if (A[rr] != null) {
      Q[rr] = N8.strictParseInt32(A[rr]);
    }
    if (A[MG0] != null) {
      Q[MG0] = N8.expectString(A[MG0]);
    }
    if (A[CG0] != null) {
      Q[CG0] = N8.expectString(A[CG0]);
    }
    if (A[pT] != null) {
      Q[pT] = N8.expectString(A[pT]);
    }
    return Q;
  }, "de_AssumeRoleWithWebIdentityResponse");
  var UE2 = tB((A, B) => {
    let Q = {};
    if (A[HG0] != null) {
      Q[HG0] = N8.expectString(A[HG0]);
    }
    if (A[OG0] != null) {
      Q[OG0] = N8.expectString(A[OG0]);
    }
    if (A[PG0] != null) {
      Q[PG0] = N8.expectString(A[PG0]);
    }
    if (A[EG0] != null) {
      Q[EG0] = N8.expectNonNull(N8.parseRfc3339DateTimeWithOffset(A[EG0]));
    }
    return Q;
  }, "de_Credentials");
  var nd4 = tB((A, B) => {
    let Q = {};
    if (A[VY] != null) {
      Q[VY] = N8.expectString(A[VY]);
    }
    return Q;
  }, "de_ExpiredTokenException");
  var ad4 = tB((A, B) => {
    let Q = {};
    if (A[VY] != null) {
      Q[VY] = N8.expectString(A[VY]);
    }
    return Q;
  }, "de_IDPCommunicationErrorException");
  var sd4 = tB((A, B) => {
    let Q = {};
    if (A[VY] != null) {
      Q[VY] = N8.expectString(A[VY]);
    }
    return Q;
  }, "de_IDPRejectedClaimException");
  var rd4 = tB((A, B) => {
    let Q = {};
    if (A[VY] != null) {
      Q[VY] = N8.expectString(A[VY]);
    }
    return Q;
  }, "de_InvalidIdentityTokenException");
  var od4 = tB((A, B) => {
    let Q = {};
    if (A[VY] != null) {
      Q[VY] = N8.expectString(A[VY]);
    }
    return Q;
  }, "de_MalformedPolicyDocumentException");
  var td4 = tB((A, B) => {
    let Q = {};
    if (A[VY] != null) {
      Q[VY] = N8.expectString(A[VY]);
    }
    return Q;
  }, "de_PackedPolicyTooLargeException");
  var ed4 = tB((A, B) => {
    let Q = {};
    if (A[VY] != null) {
      Q[VY] = N8.expectString(A[VY]);
    }
    return Q;
  }, "de_RegionDisabledException");
  var nT = tB(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var Ac4 = N8.withBaseException(iT);
  var EE2 = tB(async (A, B, Q, Z, G) => {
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
    return new Od4.HttpRequest(X);
  }, "buildHttpRpcRequest");
  var $E2 = {
    "content-type": "application/x-www-form-urlencoded"
  };
  var wE2 = "2011-06-15";
  var qE2 = "Action";
  var HG0 = "AccessKeyId";
  var Bc4 = "AssumeRole";
  var zG0 = "AssumedRoleId";
  var pr = "AssumedRoleUser";
  var Qc4 = "AssumeRoleWithWebIdentity";
  var DG0 = "Arn";
  var CG0 = "Audience";
  var ir = "Credentials";
  var UG0 = "ContextAssertion";
  var nr = "DurationSeconds";
  var EG0 = "Expiration";
  var $G0 = "ExternalId";
  var wG0 = "Key";
  var ar = "Policy";
  var sr = "PolicyArns";
  var qG0 = "ProviderArn";
  var NG0 = "ProvidedContexts";
  var LG0 = "ProviderId";
  var rr = "PackedPolicySize";
  var MG0 = "Provider";
  var or = "RoleArn";
  var tr = "RoleSessionName";
  var OG0 = "SecretAccessKey";
  var RG0 = "SubjectFromWebIdentityToken";
  var pT = "SourceIdentity";
  var TG0 = "SerialNumber";
  var PG0 = "SessionToken";
  var SG0 = "Tags";
  var jG0 = "TokenCode";
  var yG0 = "TransitiveTagKeys";
  var NE2 = "Version";
  var kG0 = "Value";
  var _G0 = "WebIdentityToken";
  var xG0 = "arn";
  var VY = "message";
  var LE2 = tB(A => Object.entries(A).map(([B, Q]) => N8.extendedEncodeURIComponent(B) + "=" + N8.extendedEncodeURIComponent(Q)).join("&"), "buildFormUrlencodedString");
  var Zc4 = tB((A, B) => {
    if (B.Error?.Code !== undefined) {
      return B.Error.Code;
    }
    if (A.statusCode == 404) {
      return "NotFound";
    }
  }, "loadQueryErrorCode");
  var uG0 = class extends Nd4.Command.classBuilder().ep(Ld4.commonParams).m(function (A, B, Q, Z) {
    return [qd4.getSerdePlugin(Q, this.serialize, this.deserialize), wd4.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSSecurityTokenServiceV20110615", "AssumeRole", {}).n("STSClient", "AssumeRoleCommand").f(undefined, GE2).ser(Rd4).de(Pd4).build() {
    static {
      tB(this, "AssumeRoleCommand");
    }
  };
  var Gc4 = y6();
  var Yc4 = S7();
  var Ic4 = k5();
  var Wc4 = B81();
  var mG0 = class extends Ic4.Command.classBuilder().ep(Wc4.commonParams).m(function (A, B, Q, Z) {
    return [Yc4.getSerdePlugin(Q, this.serialize, this.deserialize), Gc4.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSSecurityTokenServiceV20110615", "AssumeRoleWithWebIdentity", {}).n("STSClient", "AssumeRoleWithWebIdentityCommand").f(VE2, KE2).ser(Td4).de(Sd4).build() {
    static {
      tB(this, "AssumeRoleWithWebIdentityCommand");
    }
  };
  var Jc4 = A81();
  var Xc4 = {
    AssumeRoleCommand: uG0,
    AssumeRoleWithWebIdentityCommand: mG0
  };
  var ME2 = class extends Jc4.STSClient {
    static {
      tB(this, "STS");
    }
  };
  $d4.createAggregatedClient(Xc4, ME2);
  var Fc4 = B81();
  var bG0 = FU();
  var QE2 = "us-east-1";
  var OE2 = tB(A => {
    if (typeof A?.Arn === "string") {
      let B = A.Arn.split(":");
      if (B.length > 4 && B[4] !== "") {
        return B[4];
      }
    }
    return;
  }, "getAccountIdFromAssumedRoleUser");
  var RE2 = tB(async (A, B, Q) => {
    let Z = typeof A === "function" ? await A() : A;
    let G = typeof B === "function" ? await B() : B;
    Q?.debug?.("@aws-sdk/client-sts::resolveRegion", "accepting first of:", `${Z} (provider)`, `${G} (parent client)`, `${QE2} (STS default)`);
    return Z ?? G ?? QE2;
  }, "resolveRegion");
  var Vc4 = tB((A, B) => {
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
        let z = await RE2(V, A?.parentClientConfig?.region, H);
        let D = !TE2(K);
        Q = new B({
          profile: A?.parentClientConfig?.profile,
          credentialDefaultProvider: tB(() => async () => Z, "credentialDefaultProvider"),
          region: z,
          requestHandler: D ? K : undefined,
          logger: F
        });
      }
      let {
        Credentials: I,
        AssumedRoleUser: W
      } = await Q.send(new uG0(Y));
      if (!I || !I.AccessKeyId || !I.SecretAccessKey) {
        throw new Error(`Invalid response from STS.assumeRole call with role ${Y.RoleArn}`);
      }
      let J = OE2(W);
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
      bG0.setCredentialFeature(X, "CREDENTIALS_STS_ASSUME_ROLE", "i");
      return X;
    };
  }, "getDefaultRoleAssumer");
  var Kc4 = tB((A, B) => {
    let Q;
    return async Z => {
      if (!Q) {
        let {
          logger: J = A?.parentClientConfig?.logger,
          region: X,
          requestHandler: F = A?.parentClientConfig?.requestHandler,
          credentialProviderLogger: V
        } = A;
        let K = await RE2(X, A?.parentClientConfig?.region, V);
        let H = !TE2(F);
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
      } = await Q.send(new mG0(Z));
      if (!G || !G.AccessKeyId || !G.SecretAccessKey) {
        throw new Error(`Invalid response from STS.assumeRoleWithWebIdentity call with role ${Z.RoleArn}`);
      }
      let I = OE2(Y);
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
        bG0.setCredentialFeature(W, "RESOLVED_ACCOUNT_ID", "T");
      }
      bG0.setCredentialFeature(W, "CREDENTIALS_STS_ASSUME_ROLE_WEB_ID", "k");
      return W;
    };
  }, "getDefaultRoleAssumerWithWebIdentity");
  var TE2 = tB(A => {
    return A?.metadata?.handlerProtocol === "h2";
  }, "isH2");
  var PE2 = A81();
  var SE2 = tB((A, B) => {
    if (!B) {
      return A;
    } else {
      return class Q extends A {
        static {
          tB(this, "CustomizableSTSClient");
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
  var jE2 = tB((A = {}, B) => Vc4(A, SE2(PE2.STSClient, B)), "getDefaultRoleAssumer");
  var yE2 = tB((A = {}, B) => Kc4(A, SE2(PE2.STSClient, B)), "getDefaultRoleAssumerWithWebIdentity");
  var Hc4 = tB(A => B => A({
    roleAssumer: jE2(B),
    roleAssumerWithWebIdentity: yE2(B),
    ...B
  }), "decorateDefaultCredentialProvider");
}