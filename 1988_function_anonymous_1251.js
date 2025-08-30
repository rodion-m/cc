(zR8, i30) => {
  var {
    defineProperty: ML1,
    getOwnPropertyDescriptor: ry4,
    getOwnPropertyNames: oy4
  } = Object;
  var ty4 = Object.prototype.hasOwnProperty;
  var oB = (A, B) => ML1(A, "name", {
    value: B,
    configurable: true
  });
  var ey4 = (A, B) => {
    for (var Q in B) {
      ML1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var g30 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of oy4(B)) {
        if (!ty4.call(A, G) && G !== Q) {
          ML1(A, G, {
            get: () => B[G],
            enumerable: !(Z = ry4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Ak4 = (A, B, Q) => {
    g30(A, B, "default");
    return Q && g30(Q, B, "default");
  };
  var Bk4 = A => g30(ML1({}, "__esModule", {
    value: true
  }), A);
  var m30 = {};
  ey4(m30, {
    AssumeRoleCommand: () => l30,
    AssumeRoleResponseFilterSensitiveLog: () => iF2,
    AssumeRoleWithWebIdentityCommand: () => p30,
    AssumeRoleWithWebIdentityRequestFilterSensitiveLog: () => eF2,
    AssumeRoleWithWebIdentityResponseFilterSensitiveLog: () => AV2,
    ClientInputEndpointParameters: () => nk4.ClientInputEndpointParameters,
    CredentialsFilterSensitiveLog: () => d30,
    ExpiredTokenException: () => nF2,
    IDPCommunicationErrorException: () => BV2,
    IDPRejectedClaimException: () => oF2,
    InvalidIdentityTokenException: () => tF2,
    MalformedPolicyDocumentException: () => aF2,
    PackedPolicyTooLargeException: () => sF2,
    RegionDisabledException: () => rF2,
    STS: () => KV2,
    STSServiceException: () => mT,
    decorateDefaultCredentialProvider: () => rk4,
    getDefaultRoleAssumer: () => EV2,
    getDefaultRoleAssumerWithWebIdentity: () => $V2
  });
  i30.exports = Bk4(m30);
  Ak4(m30, g51(), i30.exports);
  var Qk4 = K6();
  var Zk4 = y6();
  var Gk4 = S7();
  var Yk4 = K6();
  var Ik4 = u51();
  var pF2 = K6();
  var Wk4 = K6();
  var mT = class A extends Wk4.ServiceException {
    static {
      oB(this, "STSServiceException");
    }
    constructor(B) {
      super(B);
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var d30 = oB(A => ({
    ...A,
    ...(A.SecretAccessKey && {
      SecretAccessKey: pF2.SENSITIVE_STRING
    })
  }), "CredentialsFilterSensitiveLog");
  var iF2 = oB(A => ({
    ...A,
    ...(A.Credentials && {
      Credentials: d30(A.Credentials)
    })
  }), "AssumeRoleResponseFilterSensitiveLog");
  var nF2 = class A extends mT {
    static {
      oB(this, "ExpiredTokenException");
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
  var aF2 = class A extends mT {
    static {
      oB(this, "MalformedPolicyDocumentException");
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
  var sF2 = class A extends mT {
    static {
      oB(this, "PackedPolicyTooLargeException");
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
  var rF2 = class A extends mT {
    static {
      oB(this, "RegionDisabledException");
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
  var oF2 = class A extends mT {
    static {
      oB(this, "IDPRejectedClaimException");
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
  var tF2 = class A extends mT {
    static {
      oB(this, "InvalidIdentityTokenException");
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
  var eF2 = oB(A => ({
    ...A,
    ...(A.WebIdentityToken && {
      WebIdentityToken: pF2.SENSITIVE_STRING
    })
  }), "AssumeRoleWithWebIdentityRequestFilterSensitiveLog");
  var AV2 = oB(A => ({
    ...A,
    ...(A.Credentials && {
      Credentials: d30(A.Credentials)
    })
  }), "AssumeRoleWithWebIdentityResponseFilterSensitiveLog");
  var BV2 = class A extends mT {
    static {
      oB(this, "IDPCommunicationErrorException");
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
  var c30 = kW();
  var Jk4 = pK();
  var q8 = K6();
  var Xk4 = oB(async (A, B) => {
    let Q = WV2;
    let Z;
    Z = VV2({
      ...wk4(A, B),
      [XV2]: hk4,
      [FV2]: JV2
    });
    return IV2(B, Q, "/", undefined, Z);
  }, "se_AssumeRoleCommand");
  var Fk4 = oB(async (A, B) => {
    let Q = WV2;
    let Z;
    Z = VV2({
      ...qk4(A, B),
      [XV2]: gk4,
      [FV2]: JV2
    });
    return IV2(B, Q, "/", undefined, Z);
  }, "se_AssumeRoleWithWebIdentityCommand");
  var Vk4 = oB(async (A, B) => {
    if (A.statusCode >= 300) {
      return QV2(A, B);
    }
    let Q = await c30.parseXmlBody(A.body, B);
    let Z = {};
    Z = Pk4(Q.AssumeRoleResult, B);
    return {
      $metadata: dT(A),
      ...Z
    };
  }, "de_AssumeRoleCommand");
  var Kk4 = oB(async (A, B) => {
    if (A.statusCode >= 300) {
      return QV2(A, B);
    }
    let Q = await c30.parseXmlBody(A.body, B);
    let Z = {};
    Z = Sk4(Q.AssumeRoleWithWebIdentityResult, B);
    return {
      $metadata: dT(A),
      ...Z
    };
  }, "de_AssumeRoleWithWebIdentityCommand");
  var QV2 = oB(async (A, B) => {
    let Q = {
      ...A,
      body: await c30.parseXmlErrorBody(A.body, B)
    };
    let Z = uk4(A, Q.body);
    switch (Z) {
      case "ExpiredTokenException":
      case "com.amazonaws.sts#ExpiredTokenException":
        throw await Hk4(Q, B);
      case "MalformedPolicyDocument":
      case "com.amazonaws.sts#MalformedPolicyDocumentException":
        throw await Uk4(Q, B);
      case "PackedPolicyTooLarge":
      case "com.amazonaws.sts#PackedPolicyTooLargeException":
        throw await Ek4(Q, B);
      case "RegionDisabledException":
      case "com.amazonaws.sts#RegionDisabledException":
        throw await $k4(Q, B);
      case "IDPCommunicationError":
      case "com.amazonaws.sts#IDPCommunicationErrorException":
        throw await zk4(Q, B);
      case "IDPRejectedClaim":
      case "com.amazonaws.sts#IDPRejectedClaimException":
        throw await Dk4(Q, B);
      case "InvalidIdentityToken":
      case "com.amazonaws.sts#InvalidIdentityTokenException":
        throw await Ck4(Q, B);
      default:
        let G = Q.body;
        return fk4({
          output: A,
          parsedBody: G.Error,
          errorCode: Z
        });
    }
  }, "de_CommandError");
  var Hk4 = oB(async (A, B) => {
    let Q = A.body;
    let Z = jk4(Q.Error, B);
    let G = new nF2({
      $metadata: dT(A),
      ...Z
    });
    return q8.decorateServiceException(G, Q);
  }, "de_ExpiredTokenExceptionRes");
  var zk4 = oB(async (A, B) => {
    let Q = A.body;
    let Z = yk4(Q.Error, B);
    let G = new BV2({
      $metadata: dT(A),
      ...Z
    });
    return q8.decorateServiceException(G, Q);
  }, "de_IDPCommunicationErrorExceptionRes");
  var Dk4 = oB(async (A, B) => {
    let Q = A.body;
    let Z = kk4(Q.Error, B);
    let G = new oF2({
      $metadata: dT(A),
      ...Z
    });
    return q8.decorateServiceException(G, Q);
  }, "de_IDPRejectedClaimExceptionRes");
  var Ck4 = oB(async (A, B) => {
    let Q = A.body;
    let Z = _k4(Q.Error, B);
    let G = new tF2({
      $metadata: dT(A),
      ...Z
    });
    return q8.decorateServiceException(G, Q);
  }, "de_InvalidIdentityTokenExceptionRes");
  var Uk4 = oB(async (A, B) => {
    let Q = A.body;
    let Z = xk4(Q.Error, B);
    let G = new aF2({
      $metadata: dT(A),
      ...Z
    });
    return q8.decorateServiceException(G, Q);
  }, "de_MalformedPolicyDocumentExceptionRes");
  var Ek4 = oB(async (A, B) => {
    let Q = A.body;
    let Z = vk4(Q.Error, B);
    let G = new sF2({
      $metadata: dT(A),
      ...Z
    });
    return q8.decorateServiceException(G, Q);
  }, "de_PackedPolicyTooLargeExceptionRes");
  var $k4 = oB(async (A, B) => {
    let Q = A.body;
    let Z = bk4(Q.Error, B);
    let G = new rF2({
      $metadata: dT(A),
      ...Z
    });
    return q8.decorateServiceException(G, Q);
  }, "de_RegionDisabledExceptionRes");
  var wk4 = oB((A, B) => {
    let Q = {};
    if (A[xr] != null) {
      Q[xr] = A[xr];
    }
    if (A[vr] != null) {
      Q[vr] = A[vr];
    }
    if (A[kr] != null) {
      let Z = ZV2(A[kr], B);
      if (A[kr]?.length === 0) {
        Q.PolicyArns = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `PolicyArns.${G}`;
        Q[I] = Y;
      });
    }
    if (A[yr] != null) {
      Q[yr] = A[yr];
    }
    if (A[jr] != null) {
      Q[jr] = A[jr];
    }
    if (A[_30] != null) {
      let Z = Tk4(A[_30], B);
      if (A[_30]?.length === 0) {
        Q.Tags = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `Tags.${G}`;
        Q[I] = Y;
      });
    }
    if (A[v30] != null) {
      let Z = Rk4(A[v30], B);
      if (A[v30]?.length === 0) {
        Q.TransitiveTagKeys = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `TransitiveTagKeys.${G}`;
        Q[I] = Y;
      });
    }
    if (A[L30] != null) {
      Q[L30] = A[L30];
    }
    if (A[y30] != null) {
      Q[y30] = A[y30];
    }
    if (A[x30] != null) {
      Q[x30] = A[x30];
    }
    if (A[uT] != null) {
      Q[uT] = A[uT];
    }
    if (A[R30] != null) {
      let Z = Mk4(A[R30], B);
      if (A[R30]?.length === 0) {
        Q.ProvidedContexts = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `ProvidedContexts.${G}`;
        Q[I] = Y;
      });
    }
    return Q;
  }, "se_AssumeRoleRequest");
  var qk4 = oB((A, B) => {
    let Q = {};
    if (A[xr] != null) {
      Q[xr] = A[xr];
    }
    if (A[vr] != null) {
      Q[vr] = A[vr];
    }
    if (A[f30] != null) {
      Q[f30] = A[f30];
    }
    if (A[T30] != null) {
      Q[T30] = A[T30];
    }
    if (A[kr] != null) {
      let Z = ZV2(A[kr], B);
      if (A[kr]?.length === 0) {
        Q.PolicyArns = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `PolicyArns.${G}`;
        Q[I] = Y;
      });
    }
    if (A[yr] != null) {
      Q[yr] = A[yr];
    }
    if (A[jr] != null) {
      Q[jr] = A[jr];
    }
    return Q;
  }, "se_AssumeRoleWithWebIdentityRequest");
  var ZV2 = oB((A, B) => {
    let Q = {};
    let Z = 1;
    for (let G of A) {
      if (G === null) {
        continue;
      }
      let Y = Nk4(G, B);
      Object.entries(Y).forEach(([I, W]) => {
        Q[`member.${Z}.${I}`] = W;
      });
      Z++;
    }
    return Q;
  }, "se_policyDescriptorListType");
  var Nk4 = oB((A, B) => {
    let Q = {};
    if (A[h30] != null) {
      Q[h30] = A[h30];
    }
    return Q;
  }, "se_PolicyDescriptorType");
  var Lk4 = oB((A, B) => {
    let Q = {};
    if (A[O30] != null) {
      Q[O30] = A[O30];
    }
    if (A[q30] != null) {
      Q[q30] = A[q30];
    }
    return Q;
  }, "se_ProvidedContext");
  var Mk4 = oB((A, B) => {
    let Q = {};
    let Z = 1;
    for (let G of A) {
      if (G === null) {
        continue;
      }
      let Y = Lk4(G, B);
      Object.entries(Y).forEach(([I, W]) => {
        Q[`member.${Z}.${I}`] = W;
      });
      Z++;
    }
    return Q;
  }, "se_ProvidedContextsListType");
  var Ok4 = oB((A, B) => {
    let Q = {};
    if (A[M30] != null) {
      Q[M30] = A[M30];
    }
    if (A[b30] != null) {
      Q[b30] = A[b30];
    }
    return Q;
  }, "se_Tag");
  var Rk4 = oB((A, B) => {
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
  var Tk4 = oB((A, B) => {
    let Q = {};
    let Z = 1;
    for (let G of A) {
      if (G === null) {
        continue;
      }
      let Y = Ok4(G, B);
      Object.entries(Y).forEach(([I, W]) => {
        Q[`member.${Z}.${I}`] = W;
      });
      Z++;
    }
    return Q;
  }, "se_tagListType");
  var GV2 = oB((A, B) => {
    let Q = {};
    if (A[E30] != null) {
      Q[E30] = q8.expectString(A[E30]);
    }
    if (A[$30] != null) {
      Q[$30] = q8.expectString(A[$30]);
    }
    return Q;
  }, "de_AssumedRoleUser");
  var Pk4 = oB((A, B) => {
    let Q = {};
    if (A[Sr] != null) {
      Q[Sr] = YV2(A[Sr], B);
    }
    if (A[Pr] != null) {
      Q[Pr] = GV2(A[Pr], B);
    }
    if (A[_r] != null) {
      Q[_r] = q8.strictParseInt32(A[_r]);
    }
    if (A[uT] != null) {
      Q[uT] = q8.expectString(A[uT]);
    }
    return Q;
  }, "de_AssumeRoleResponse");
  var Sk4 = oB((A, B) => {
    let Q = {};
    if (A[Sr] != null) {
      Q[Sr] = YV2(A[Sr], B);
    }
    if (A[j30] != null) {
      Q[j30] = q8.expectString(A[j30]);
    }
    if (A[Pr] != null) {
      Q[Pr] = GV2(A[Pr], B);
    }
    if (A[_r] != null) {
      Q[_r] = q8.strictParseInt32(A[_r]);
    }
    if (A[P30] != null) {
      Q[P30] = q8.expectString(A[P30]);
    }
    if (A[w30] != null) {
      Q[w30] = q8.expectString(A[w30]);
    }
    if (A[uT] != null) {
      Q[uT] = q8.expectString(A[uT]);
    }
    return Q;
  }, "de_AssumeRoleWithWebIdentityResponse");
  var YV2 = oB((A, B) => {
    let Q = {};
    if (A[U30] != null) {
      Q[U30] = q8.expectString(A[U30]);
    }
    if (A[S30] != null) {
      Q[S30] = q8.expectString(A[S30]);
    }
    if (A[k30] != null) {
      Q[k30] = q8.expectString(A[k30]);
    }
    if (A[N30] != null) {
      Q[N30] = q8.expectNonNull(q8.parseRfc3339DateTimeWithOffset(A[N30]));
    }
    return Q;
  }, "de_Credentials");
  var jk4 = oB((A, B) => {
    let Q = {};
    if (A[JY] != null) {
      Q[JY] = q8.expectString(A[JY]);
    }
    return Q;
  }, "de_ExpiredTokenException");
  var yk4 = oB((A, B) => {
    let Q = {};
    if (A[JY] != null) {
      Q[JY] = q8.expectString(A[JY]);
    }
    return Q;
  }, "de_IDPCommunicationErrorException");
  var kk4 = oB((A, B) => {
    let Q = {};
    if (A[JY] != null) {
      Q[JY] = q8.expectString(A[JY]);
    }
    return Q;
  }, "de_IDPRejectedClaimException");
  var _k4 = oB((A, B) => {
    let Q = {};
    if (A[JY] != null) {
      Q[JY] = q8.expectString(A[JY]);
    }
    return Q;
  }, "de_InvalidIdentityTokenException");
  var xk4 = oB((A, B) => {
    let Q = {};
    if (A[JY] != null) {
      Q[JY] = q8.expectString(A[JY]);
    }
    return Q;
  }, "de_MalformedPolicyDocumentException");
  var vk4 = oB((A, B) => {
    let Q = {};
    if (A[JY] != null) {
      Q[JY] = q8.expectString(A[JY]);
    }
    return Q;
  }, "de_PackedPolicyTooLargeException");
  var bk4 = oB((A, B) => {
    let Q = {};
    if (A[JY] != null) {
      Q[JY] = q8.expectString(A[JY]);
    }
    return Q;
  }, "de_RegionDisabledException");
  var dT = oB(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var fk4 = q8.withBaseException(mT);
  var IV2 = oB(async (A, B, Q, Z, G) => {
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
    return new Jk4.HttpRequest(X);
  }, "buildHttpRpcRequest");
  var WV2 = {
    "content-type": "application/x-www-form-urlencoded"
  };
  var JV2 = "2011-06-15";
  var XV2 = "Action";
  var U30 = "AccessKeyId";
  var hk4 = "AssumeRole";
  var E30 = "AssumedRoleId";
  var Pr = "AssumedRoleUser";
  var gk4 = "AssumeRoleWithWebIdentity";
  var $30 = "Arn";
  var w30 = "Audience";
  var Sr = "Credentials";
  var q30 = "ContextAssertion";
  var jr = "DurationSeconds";
  var N30 = "Expiration";
  var L30 = "ExternalId";
  var M30 = "Key";
  var yr = "Policy";
  var kr = "PolicyArns";
  var O30 = "ProviderArn";
  var R30 = "ProvidedContexts";
  var T30 = "ProviderId";
  var _r = "PackedPolicySize";
  var P30 = "Provider";
  var xr = "RoleArn";
  var vr = "RoleSessionName";
  var S30 = "SecretAccessKey";
  var j30 = "SubjectFromWebIdentityToken";
  var uT = "SourceIdentity";
  var y30 = "SerialNumber";
  var k30 = "SessionToken";
  var _30 = "Tags";
  var x30 = "TokenCode";
  var v30 = "TransitiveTagKeys";
  var FV2 = "Version";
  var b30 = "Value";
  var f30 = "WebIdentityToken";
  var h30 = "arn";
  var JY = "message";
  var VV2 = oB(A => Object.entries(A).map(([B, Q]) => q8.extendedEncodeURIComponent(B) + "=" + q8.extendedEncodeURIComponent(Q)).join("&"), "buildFormUrlencodedString");
  var uk4 = oB((A, B) => {
    if (B.Error?.Code !== undefined) {
      return B.Error.Code;
    }
    if (A.statusCode == 404) {
      return "NotFound";
    }
  }, "loadQueryErrorCode");
  var l30 = class extends Yk4.Command.classBuilder().ep(Ik4.commonParams).m(function (A, B, Q, Z) {
    return [Gk4.getSerdePlugin(Q, this.serialize, this.deserialize), Zk4.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSSecurityTokenServiceV20110615", "AssumeRole", {}).n("STSClient", "AssumeRoleCommand").f(undefined, iF2).ser(Xk4).de(Vk4).build() {
    static {
      oB(this, "AssumeRoleCommand");
    }
  };
  var mk4 = y6();
  var dk4 = S7();
  var ck4 = K6();
  var lk4 = u51();
  var p30 = class extends ck4.Command.classBuilder().ep(lk4.commonParams).m(function (A, B, Q, Z) {
    return [dk4.getSerdePlugin(Q, this.serialize, this.deserialize), mk4.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSSecurityTokenServiceV20110615", "AssumeRoleWithWebIdentity", {}).n("STSClient", "AssumeRoleWithWebIdentityCommand").f(eF2, AV2).ser(Fk4).de(Kk4).build() {
    static {
      oB(this, "AssumeRoleWithWebIdentityCommand");
    }
  };
  var pk4 = g51();
  var ik4 = {
    AssumeRoleCommand: l30,
    AssumeRoleWithWebIdentityCommand: p30
  };
  var KV2 = class extends pk4.STSClient {
    static {
      oB(this, "STS");
    }
  };
  Qk4.createAggregatedClient(ik4, KV2);
  var nk4 = u51();
  var u30 = Aw();
  var lF2 = "us-east-1";
  var HV2 = oB(A => {
    if (typeof A?.Arn === "string") {
      let B = A.Arn.split(":");
      if (B.length > 4 && B[4] !== "") {
        return B[4];
      }
    }
    return;
  }, "getAccountIdFromAssumedRoleUser");
  var zV2 = oB(async (A, B, Q) => {
    let Z = typeof A === "function" ? await A() : A;
    let G = typeof B === "function" ? await B() : B;
    Q?.debug?.("@aws-sdk/client-sts::resolveRegion", "accepting first of:", `${Z} (provider)`, `${G} (parent client)`, `${lF2} (STS default)`);
    return Z ?? G ?? lF2;
  }, "resolveRegion");
  var ak4 = oB((A, B) => {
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
        let z = await zV2(V, A?.parentClientConfig?.region, H);
        let D = !DV2(K);
        Q = new B({
          profile: A?.parentClientConfig?.profile,
          credentialDefaultProvider: oB(() => async () => Z, "credentialDefaultProvider"),
          region: z,
          requestHandler: D ? K : undefined,
          logger: F
        });
      }
      let {
        Credentials: I,
        AssumedRoleUser: W
      } = await Q.send(new l30(Y));
      if (!I || !I.AccessKeyId || !I.SecretAccessKey) {
        throw new Error(`Invalid response from STS.assumeRole call with role ${Y.RoleArn}`);
      }
      let J = HV2(W);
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
      u30.setCredentialFeature(X, "CREDENTIALS_STS_ASSUME_ROLE", "i");
      return X;
    };
  }, "getDefaultRoleAssumer");
  var sk4 = oB((A, B) => {
    let Q;
    return async Z => {
      if (!Q) {
        let {
          logger: J = A?.parentClientConfig?.logger,
          region: X,
          requestHandler: F = A?.parentClientConfig?.requestHandler,
          credentialProviderLogger: V
        } = A;
        let K = await zV2(X, A?.parentClientConfig?.region, V);
        let H = !DV2(F);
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
      } = await Q.send(new p30(Z));
      if (!G || !G.AccessKeyId || !G.SecretAccessKey) {
        throw new Error(`Invalid response from STS.assumeRoleWithWebIdentity call with role ${Z.RoleArn}`);
      }
      let I = HV2(Y);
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
        u30.setCredentialFeature(W, "RESOLVED_ACCOUNT_ID", "T");
      }
      u30.setCredentialFeature(W, "CREDENTIALS_STS_ASSUME_ROLE_WEB_ID", "k");
      return W;
    };
  }, "getDefaultRoleAssumerWithWebIdentity");
  var DV2 = oB(A => {
    return A?.metadata?.handlerProtocol === "h2";
  }, "isH2");
  var CV2 = g51();
  var UV2 = oB((A, B) => {
    if (!B) {
      return A;
    } else {
      return class Q extends A {
        static {
          oB(this, "CustomizableSTSClient");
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
  var EV2 = oB((A = {}, B) => ak4(A, UV2(CV2.STSClient, B)), "getDefaultRoleAssumer");
  var $V2 = oB((A = {}, B) => sk4(A, UV2(CV2.STSClient, B)), "getDefaultRoleAssumerWithWebIdentity");
  var rk4 = oB(A => B => A({
    roleAssumer: EV2(B),
    roleAssumerWithWebIdentity: $V2(B),
    ...B
  }), "decorateDefaultCredentialProvider");
}