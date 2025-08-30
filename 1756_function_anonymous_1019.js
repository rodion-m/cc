(LE8, QQ0) => {
  var {
    defineProperty: R$1,
    getOwnPropertyDescriptor: Y24,
    getOwnPropertyNames: I24
  } = Object;
  var W24 = Object.prototype.hasOwnProperty;
  var sB = (A, B) => R$1(A, "name", {
    value: B,
    configurable: true
  });
  var J24 = (A, B) => {
    for (var Q in B) {
      R$1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var sB0 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of I24(B)) {
        if (!W24.call(A, G) && G !== Q) {
          R$1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Y24(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var X24 = (A, B, Q) => {
    sB0(A, B, "default");
    return Q && sB0(Q, B, "default");
  };
  var F24 = A => sB0(R$1({}, "__esModule", {
    value: true
  }), A);
  var oB0 = {};
  J24(oB0, {
    AssumeRoleCommand: () => AQ0,
    AssumeRoleResponseFilterSensitiveLog: () => bpA,
    AssumeRoleWithWebIdentityCommand: () => BQ0,
    AssumeRoleWithWebIdentityRequestFilterSensitiveLog: () => cpA,
    AssumeRoleWithWebIdentityResponseFilterSensitiveLog: () => lpA,
    ClientInputEndpointParameters: () => QB4.ClientInputEndpointParameters,
    CredentialsFilterSensitiveLog: () => tB0,
    ExpiredTokenException: () => fpA,
    IDPCommunicationErrorException: () => ppA,
    IDPRejectedClaimException: () => mpA,
    InvalidIdentityTokenException: () => dpA,
    MalformedPolicyDocumentException: () => hpA,
    PackedPolicyTooLargeException: () => gpA,
    RegionDisabledException: () => upA,
    STS: () => QiA,
    STSServiceException: () => oR,
    decorateDefaultCredentialProvider: () => YB4,
    getDefaultRoleAssumer: () => JiA,
    getDefaultRoleAssumerWithWebIdentity: () => XiA
  });
  QQ0.exports = F24(oB0);
  X24(oB0, f41(), QQ0.exports);
  var V24 = qG();
  var K24 = y6();
  var H24 = S7();
  var z24 = qG();
  var D24 = h41();
  var vpA = qG();
  var C24 = qG();
  var oR = class A extends C24.ServiceException {
    static {
      sB(this, "STSServiceException");
    }
    constructor(B) {
      super(B);
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var tB0 = sB(A => ({
    ...A,
    ...(A.SecretAccessKey && {
      SecretAccessKey: vpA.SENSITIVE_STRING
    })
  }), "CredentialsFilterSensitiveLog");
  var bpA = sB(A => ({
    ...A,
    ...(A.Credentials && {
      Credentials: tB0(A.Credentials)
    })
  }), "AssumeRoleResponseFilterSensitiveLog");
  var fpA = class A extends oR {
    static {
      sB(this, "ExpiredTokenException");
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
  var hpA = class A extends oR {
    static {
      sB(this, "MalformedPolicyDocumentException");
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
  var gpA = class A extends oR {
    static {
      sB(this, "PackedPolicyTooLargeException");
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
  var upA = class A extends oR {
    static {
      sB(this, "RegionDisabledException");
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
  var mpA = class A extends oR {
    static {
      sB(this, "IDPRejectedClaimException");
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
  var dpA = class A extends oR {
    static {
      sB(this, "InvalidIdentityTokenException");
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
  var cpA = sB(A => ({
    ...A,
    ...(A.WebIdentityToken && {
      WebIdentityToken: vpA.SENSITIVE_STRING
    })
  }), "AssumeRoleWithWebIdentityRequestFilterSensitiveLog");
  var lpA = sB(A => ({
    ...A,
    ...(A.Credentials && {
      Credentials: tB0(A.Credentials)
    })
  }), "AssumeRoleWithWebIdentityResponseFilterSensitiveLog");
  var ppA = class A extends oR {
    static {
      sB(this, "IDPCommunicationErrorException");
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
  var eB0 = OW();
  var U24 = w$1();
  var U8 = qG();
  var E24 = sB(async (A, B) => {
    let Q = opA;
    let Z;
    Z = BiA({
      ...S24(A, B),
      [epA]: n24,
      [AiA]: tpA
    });
    return rpA(B, Q, "/", undefined, Z);
  }, "se_AssumeRoleCommand");
  var $24 = sB(async (A, B) => {
    let Q = opA;
    let Z;
    Z = BiA({
      ...j24(A, B),
      [epA]: a24,
      [AiA]: tpA
    });
    return rpA(B, Q, "/", undefined, Z);
  }, "se_AssumeRoleWithWebIdentityCommand");
  var w24 = sB(async (A, B) => {
    if (A.statusCode >= 300) {
      return ipA(A, B);
    }
    let Q = await eB0.parseXmlBody(A.body, B);
    let Z = {};
    Z = f24(Q.AssumeRoleResult, B);
    return {
      $metadata: tR(A),
      ...Z
    };
  }, "de_AssumeRoleCommand");
  var q24 = sB(async (A, B) => {
    if (A.statusCode >= 300) {
      return ipA(A, B);
    }
    let Q = await eB0.parseXmlBody(A.body, B);
    let Z = {};
    Z = h24(Q.AssumeRoleWithWebIdentityResult, B);
    return {
      $metadata: tR(A),
      ...Z
    };
  }, "de_AssumeRoleWithWebIdentityCommand");
  var ipA = sB(async (A, B) => {
    let Q = {
      ...A,
      body: await eB0.parseXmlErrorBody(A.body, B)
    };
    let Z = s24(A, Q.body);
    switch (Z) {
      case "ExpiredTokenException":
      case "com.amazonaws.sts#ExpiredTokenException":
        throw await N24(Q, B);
      case "MalformedPolicyDocument":
      case "com.amazonaws.sts#MalformedPolicyDocumentException":
        throw await R24(Q, B);
      case "PackedPolicyTooLarge":
      case "com.amazonaws.sts#PackedPolicyTooLargeException":
        throw await T24(Q, B);
      case "RegionDisabledException":
      case "com.amazonaws.sts#RegionDisabledException":
        throw await P24(Q, B);
      case "IDPCommunicationError":
      case "com.amazonaws.sts#IDPCommunicationErrorException":
        throw await L24(Q, B);
      case "IDPRejectedClaim":
      case "com.amazonaws.sts#IDPRejectedClaimException":
        throw await M24(Q, B);
      case "InvalidIdentityToken":
      case "com.amazonaws.sts#InvalidIdentityTokenException":
        throw await O24(Q, B);
      default:
        let G = Q.body;
        return i24({
          output: A,
          parsedBody: G.Error,
          errorCode: Z
        });
    }
  }, "de_CommandError");
  var N24 = sB(async (A, B) => {
    let Q = A.body;
    let Z = g24(Q.Error, B);
    let G = new fpA({
      $metadata: tR(A),
      ...Z
    });
    return U8.decorateServiceException(G, Q);
  }, "de_ExpiredTokenExceptionRes");
  var L24 = sB(async (A, B) => {
    let Q = A.body;
    let Z = u24(Q.Error, B);
    let G = new ppA({
      $metadata: tR(A),
      ...Z
    });
    return U8.decorateServiceException(G, Q);
  }, "de_IDPCommunicationErrorExceptionRes");
  var M24 = sB(async (A, B) => {
    let Q = A.body;
    let Z = m24(Q.Error, B);
    let G = new mpA({
      $metadata: tR(A),
      ...Z
    });
    return U8.decorateServiceException(G, Q);
  }, "de_IDPRejectedClaimExceptionRes");
  var O24 = sB(async (A, B) => {
    let Q = A.body;
    let Z = d24(Q.Error, B);
    let G = new dpA({
      $metadata: tR(A),
      ...Z
    });
    return U8.decorateServiceException(G, Q);
  }, "de_InvalidIdentityTokenExceptionRes");
  var R24 = sB(async (A, B) => {
    let Q = A.body;
    let Z = c24(Q.Error, B);
    let G = new hpA({
      $metadata: tR(A),
      ...Z
    });
    return U8.decorateServiceException(G, Q);
  }, "de_MalformedPolicyDocumentExceptionRes");
  var T24 = sB(async (A, B) => {
    let Q = A.body;
    let Z = l24(Q.Error, B);
    let G = new gpA({
      $metadata: tR(A),
      ...Z
    });
    return U8.decorateServiceException(G, Q);
  }, "de_PackedPolicyTooLargeExceptionRes");
  var P24 = sB(async (A, B) => {
    let Q = A.body;
    let Z = p24(Q.Error, B);
    let G = new upA({
      $metadata: tR(A),
      ...Z
    });
    return U8.decorateServiceException(G, Q);
  }, "de_RegionDisabledExceptionRes");
  var S24 = sB((A, B) => {
    let Q = {};
    if (A[Oa] != null) {
      Q[Oa] = A[Oa];
    }
    if (A[Ra] != null) {
      Q[Ra] = A[Ra];
    }
    if (A[La] != null) {
      let Z = npA(A[La], B);
      if (A[La]?.length === 0) {
        Q.PolicyArns = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `PolicyArns.${G}`;
        Q[I] = Y;
      });
    }
    if (A[Na] != null) {
      Q[Na] = A[Na];
    }
    if (A[qa] != null) {
      Q[qa] = A[qa];
    }
    if (A[cB0] != null) {
      let Z = b24(A[cB0], B);
      if (A[cB0]?.length === 0) {
        Q.Tags = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `Tags.${G}`;
        Q[I] = Y;
      });
    }
    if (A[pB0] != null) {
      let Z = v24(A[pB0], B);
      if (A[pB0]?.length === 0) {
        Q.TransitiveTagKeys = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `TransitiveTagKeys.${G}`;
        Q[I] = Y;
      });
    }
    if (A[_B0] != null) {
      Q[_B0] = A[_B0];
    }
    if (A[mB0] != null) {
      Q[mB0] = A[mB0];
    }
    if (A[lB0] != null) {
      Q[lB0] = A[lB0];
    }
    if (A[rR] != null) {
      Q[rR] = A[rR];
    }
    if (A[bB0] != null) {
      let Z = _24(A[bB0], B);
      if (A[bB0]?.length === 0) {
        Q.ProvidedContexts = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `ProvidedContexts.${G}`;
        Q[I] = Y;
      });
    }
    return Q;
  }, "se_AssumeRoleRequest");
  var j24 = sB((A, B) => {
    let Q = {};
    if (A[Oa] != null) {
      Q[Oa] = A[Oa];
    }
    if (A[Ra] != null) {
      Q[Ra] = A[Ra];
    }
    if (A[nB0] != null) {
      Q[nB0] = A[nB0];
    }
    if (A[fB0] != null) {
      Q[fB0] = A[fB0];
    }
    if (A[La] != null) {
      let Z = npA(A[La], B);
      if (A[La]?.length === 0) {
        Q.PolicyArns = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `PolicyArns.${G}`;
        Q[I] = Y;
      });
    }
    if (A[Na] != null) {
      Q[Na] = A[Na];
    }
    if (A[qa] != null) {
      Q[qa] = A[qa];
    }
    return Q;
  }, "se_AssumeRoleWithWebIdentityRequest");
  var npA = sB((A, B) => {
    let Q = {};
    let Z = 1;
    for (let G of A) {
      if (G === null) {
        continue;
      }
      let Y = y24(G, B);
      Object.entries(Y).forEach(([I, W]) => {
        Q[`member.${Z}.${I}`] = W;
      });
      Z++;
    }
    return Q;
  }, "se_policyDescriptorListType");
  var y24 = sB((A, B) => {
    let Q = {};
    if (A[aB0] != null) {
      Q[aB0] = A[aB0];
    }
    return Q;
  }, "se_PolicyDescriptorType");
  var k24 = sB((A, B) => {
    let Q = {};
    if (A[vB0] != null) {
      Q[vB0] = A[vB0];
    }
    if (A[yB0] != null) {
      Q[yB0] = A[yB0];
    }
    return Q;
  }, "se_ProvidedContext");
  var _24 = sB((A, B) => {
    let Q = {};
    let Z = 1;
    for (let G of A) {
      if (G === null) {
        continue;
      }
      let Y = k24(G, B);
      Object.entries(Y).forEach(([I, W]) => {
        Q[`member.${Z}.${I}`] = W;
      });
      Z++;
    }
    return Q;
  }, "se_ProvidedContextsListType");
  var x24 = sB((A, B) => {
    let Q = {};
    if (A[xB0] != null) {
      Q[xB0] = A[xB0];
    }
    if (A[iB0] != null) {
      Q[iB0] = A[iB0];
    }
    return Q;
  }, "se_Tag");
  var v24 = sB((A, B) => {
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
  var b24 = sB((A, B) => {
    let Q = {};
    let Z = 1;
    for (let G of A) {
      if (G === null) {
        continue;
      }
      let Y = x24(G, B);
      Object.entries(Y).forEach(([I, W]) => {
        Q[`member.${Z}.${I}`] = W;
      });
      Z++;
    }
    return Q;
  }, "se_tagListType");
  var apA = sB((A, B) => {
    let Q = {};
    if (A[PB0] != null) {
      Q[PB0] = U8.expectString(A[PB0]);
    }
    if (A[SB0] != null) {
      Q[SB0] = U8.expectString(A[SB0]);
    }
    return Q;
  }, "de_AssumedRoleUser");
  var f24 = sB((A, B) => {
    let Q = {};
    if (A[wa] != null) {
      Q[wa] = spA(A[wa], B);
    }
    if (A[$a] != null) {
      Q[$a] = apA(A[$a], B);
    }
    if (A[Ma] != null) {
      Q[Ma] = U8.strictParseInt32(A[Ma]);
    }
    if (A[rR] != null) {
      Q[rR] = U8.expectString(A[rR]);
    }
    return Q;
  }, "de_AssumeRoleResponse");
  var h24 = sB((A, B) => {
    let Q = {};
    if (A[wa] != null) {
      Q[wa] = spA(A[wa], B);
    }
    if (A[uB0] != null) {
      Q[uB0] = U8.expectString(A[uB0]);
    }
    if (A[$a] != null) {
      Q[$a] = apA(A[$a], B);
    }
    if (A[Ma] != null) {
      Q[Ma] = U8.strictParseInt32(A[Ma]);
    }
    if (A[hB0] != null) {
      Q[hB0] = U8.expectString(A[hB0]);
    }
    if (A[jB0] != null) {
      Q[jB0] = U8.expectString(A[jB0]);
    }
    if (A[rR] != null) {
      Q[rR] = U8.expectString(A[rR]);
    }
    return Q;
  }, "de_AssumeRoleWithWebIdentityResponse");
  var spA = sB((A, B) => {
    let Q = {};
    if (A[TB0] != null) {
      Q[TB0] = U8.expectString(A[TB0]);
    }
    if (A[gB0] != null) {
      Q[gB0] = U8.expectString(A[gB0]);
    }
    if (A[dB0] != null) {
      Q[dB0] = U8.expectString(A[dB0]);
    }
    if (A[kB0] != null) {
      Q[kB0] = U8.expectNonNull(U8.parseRfc3339DateTimeWithOffset(A[kB0]));
    }
    return Q;
  }, "de_Credentials");
  var g24 = sB((A, B) => {
    let Q = {};
    if (A[BY] != null) {
      Q[BY] = U8.expectString(A[BY]);
    }
    return Q;
  }, "de_ExpiredTokenException");
  var u24 = sB((A, B) => {
    let Q = {};
    if (A[BY] != null) {
      Q[BY] = U8.expectString(A[BY]);
    }
    return Q;
  }, "de_IDPCommunicationErrorException");
  var m24 = sB((A, B) => {
    let Q = {};
    if (A[BY] != null) {
      Q[BY] = U8.expectString(A[BY]);
    }
    return Q;
  }, "de_IDPRejectedClaimException");
  var d24 = sB((A, B) => {
    let Q = {};
    if (A[BY] != null) {
      Q[BY] = U8.expectString(A[BY]);
    }
    return Q;
  }, "de_InvalidIdentityTokenException");
  var c24 = sB((A, B) => {
    let Q = {};
    if (A[BY] != null) {
      Q[BY] = U8.expectString(A[BY]);
    }
    return Q;
  }, "de_MalformedPolicyDocumentException");
  var l24 = sB((A, B) => {
    let Q = {};
    if (A[BY] != null) {
      Q[BY] = U8.expectString(A[BY]);
    }
    return Q;
  }, "de_PackedPolicyTooLargeException");
  var p24 = sB((A, B) => {
    let Q = {};
    if (A[BY] != null) {
      Q[BY] = U8.expectString(A[BY]);
    }
    return Q;
  }, "de_RegionDisabledException");
  var tR = sB(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var i24 = U8.withBaseException(oR);
  var rpA = sB(async (A, B, Q, Z, G) => {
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
    return new U24.HttpRequest(X);
  }, "buildHttpRpcRequest");
  var opA = {
    "content-type": "application/x-www-form-urlencoded"
  };
  var tpA = "2011-06-15";
  var epA = "Action";
  var TB0 = "AccessKeyId";
  var n24 = "AssumeRole";
  var PB0 = "AssumedRoleId";
  var $a = "AssumedRoleUser";
  var a24 = "AssumeRoleWithWebIdentity";
  var SB0 = "Arn";
  var jB0 = "Audience";
  var wa = "Credentials";
  var yB0 = "ContextAssertion";
  var qa = "DurationSeconds";
  var kB0 = "Expiration";
  var _B0 = "ExternalId";
  var xB0 = "Key";
  var Na = "Policy";
  var La = "PolicyArns";
  var vB0 = "ProviderArn";
  var bB0 = "ProvidedContexts";
  var fB0 = "ProviderId";
  var Ma = "PackedPolicySize";
  var hB0 = "Provider";
  var Oa = "RoleArn";
  var Ra = "RoleSessionName";
  var gB0 = "SecretAccessKey";
  var uB0 = "SubjectFromWebIdentityToken";
  var rR = "SourceIdentity";
  var mB0 = "SerialNumber";
  var dB0 = "SessionToken";
  var cB0 = "Tags";
  var lB0 = "TokenCode";
  var pB0 = "TransitiveTagKeys";
  var AiA = "Version";
  var iB0 = "Value";
  var nB0 = "WebIdentityToken";
  var aB0 = "arn";
  var BY = "message";
  var BiA = sB(A => Object.entries(A).map(([B, Q]) => U8.extendedEncodeURIComponent(B) + "=" + U8.extendedEncodeURIComponent(Q)).join("&"), "buildFormUrlencodedString");
  var s24 = sB((A, B) => {
    if (B.Error?.Code !== undefined) {
      return B.Error.Code;
    }
    if (A.statusCode == 404) {
      return "NotFound";
    }
  }, "loadQueryErrorCode");
  var AQ0 = class extends z24.Command.classBuilder().ep(D24.commonParams).m(function (A, B, Q, Z) {
    return [H24.getSerdePlugin(Q, this.serialize, this.deserialize), K24.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSSecurityTokenServiceV20110615", "AssumeRole", {}).n("STSClient", "AssumeRoleCommand").f(undefined, bpA).ser(E24).de(w24).build() {
    static {
      sB(this, "AssumeRoleCommand");
    }
  };
  var r24 = y6();
  var o24 = S7();
  var t24 = qG();
  var e24 = h41();
  var BQ0 = class extends t24.Command.classBuilder().ep(e24.commonParams).m(function (A, B, Q, Z) {
    return [o24.getSerdePlugin(Q, this.serialize, this.deserialize), r24.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSSecurityTokenServiceV20110615", "AssumeRoleWithWebIdentity", {}).n("STSClient", "AssumeRoleWithWebIdentityCommand").f(cpA, lpA).ser($24).de(q24).build() {
    static {
      sB(this, "AssumeRoleWithWebIdentityCommand");
    }
  };
  var AB4 = f41();
  var BB4 = {
    AssumeRoleCommand: AQ0,
    AssumeRoleWithWebIdentityCommand: BQ0
  };
  var QiA = class extends AB4.STSClient {
    static {
      sB(this, "STS");
    }
  };
  V24.createAggregatedClient(BB4, QiA);
  var QB4 = h41();
  var rB0 = uN();
  var xpA = "us-east-1";
  var ZiA = sB(A => {
    if (typeof A?.Arn === "string") {
      let B = A.Arn.split(":");
      if (B.length > 4 && B[4] !== "") {
        return B[4];
      }
    }
    return;
  }, "getAccountIdFromAssumedRoleUser");
  var GiA = sB(async (A, B, Q) => {
    let Z = typeof A === "function" ? await A() : A;
    let G = typeof B === "function" ? await B() : B;
    Q?.debug?.("@aws-sdk/client-sts::resolveRegion", "accepting first of:", `${Z} (provider)`, `${G} (parent client)`, `${xpA} (STS default)`);
    return Z ?? G ?? xpA;
  }, "resolveRegion");
  var ZB4 = sB((A, B) => {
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
        let z = await GiA(V, A?.parentClientConfig?.region, H);
        let D = !YiA(K);
        Q = new B({
          profile: A?.parentClientConfig?.profile,
          credentialDefaultProvider: sB(() => async () => Z, "credentialDefaultProvider"),
          region: z,
          requestHandler: D ? K : undefined,
          logger: F
        });
      }
      let {
        Credentials: I,
        AssumedRoleUser: W
      } = await Q.send(new AQ0(Y));
      if (!I || !I.AccessKeyId || !I.SecretAccessKey) {
        throw new Error(`Invalid response from STS.assumeRole call with role ${Y.RoleArn}`);
      }
      let J = ZiA(W);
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
      rB0.setCredentialFeature(X, "CREDENTIALS_STS_ASSUME_ROLE", "i");
      return X;
    };
  }, "getDefaultRoleAssumer");
  var GB4 = sB((A, B) => {
    let Q;
    return async Z => {
      if (!Q) {
        let {
          logger: J = A?.parentClientConfig?.logger,
          region: X,
          requestHandler: F = A?.parentClientConfig?.requestHandler,
          credentialProviderLogger: V
        } = A;
        let K = await GiA(X, A?.parentClientConfig?.region, V);
        let H = !YiA(F);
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
      } = await Q.send(new BQ0(Z));
      if (!G || !G.AccessKeyId || !G.SecretAccessKey) {
        throw new Error(`Invalid response from STS.assumeRoleWithWebIdentity call with role ${Z.RoleArn}`);
      }
      let I = ZiA(Y);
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
        rB0.setCredentialFeature(W, "RESOLVED_ACCOUNT_ID", "T");
      }
      rB0.setCredentialFeature(W, "CREDENTIALS_STS_ASSUME_ROLE_WEB_ID", "k");
      return W;
    };
  }, "getDefaultRoleAssumerWithWebIdentity");
  var YiA = sB(A => {
    return A?.metadata?.handlerProtocol === "h2";
  }, "isH2");
  var IiA = f41();
  var WiA = sB((A, B) => {
    if (!B) {
      return A;
    } else {
      return class Q extends A {
        static {
          sB(this, "CustomizableSTSClient");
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
  var JiA = sB((A = {}, B) => ZB4(A, WiA(IiA.STSClient, B)), "getDefaultRoleAssumer");
  var XiA = sB((A = {}, B) => GB4(A, WiA(IiA.STSClient, B)), "getDefaultRoleAssumerWithWebIdentity");
  var YB4 = sB(A => B => A({
    roleAssumer: JiA(B),
    roleAssumerWithWebIdentity: XiA(B),
    ...B
  }), "decorateDefaultCredentialProvider");
}