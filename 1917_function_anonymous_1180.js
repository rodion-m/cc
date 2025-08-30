(tL8, n50) => {
  var {
    defineProperty: EN1,
    getOwnPropertyDescriptor: LE4,
    getOwnPropertyNames: ME4
  } = Object;
  var OE4 = Object.prototype.hasOwnProperty;
  var rB = (A, B) => EN1(A, "name", {
    value: B,
    configurable: true
  });
  var RE4 = (A, B) => {
    for (var Q in B) {
      EN1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var u50 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of ME4(B)) {
        if (!OE4.call(A, G) && G !== Q) {
          EN1(A, G, {
            get: () => B[G],
            enumerable: !(Z = LE4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var TE4 = (A, B, Q) => {
    u50(A, B, "default");
    return Q && u50(Q, B, "default");
  };
  var PE4 = A => u50(EN1({}, "__esModule", {
    value: true
  }), A);
  var d50 = {};
  RE4(d50, {
    AssumeRoleCommand: () => p50,
    AssumeRoleResponseFilterSensitiveLog: () => X82,
    AssumeRoleWithWebIdentityCommand: () => i50,
    AssumeRoleWithWebIdentityRequestFilterSensitiveLog: () => C82,
    AssumeRoleWithWebIdentityResponseFilterSensitiveLog: () => U82,
    ClientInputEndpointParameters: () => w$4.ClientInputEndpointParameters,
    CredentialsFilterSensitiveLog: () => c50,
    ExpiredTokenException: () => F82,
    IDPCommunicationErrorException: () => E82,
    IDPRejectedClaimException: () => z82,
    InvalidIdentityTokenException: () => D82,
    MalformedPolicyDocumentException: () => V82,
    PackedPolicyTooLargeException: () => K82,
    RegionDisabledException: () => H82,
    STS: () => S82,
    STSServiceException: () => qT,
    decorateDefaultCredentialProvider: () => L$4,
    getDefaultRoleAssumer: () => v82,
    getDefaultRoleAssumerWithWebIdentity: () => b82
  });
  n50.exports = PE4(d50);
  TE4(d50, U51(), n50.exports);
  var SE4 = u4();
  var jE4 = y6();
  var yE4 = S7();
  var kE4 = u4();
  var _E4 = E51();
  var J82 = u4();
  var xE4 = u4();
  var qT = class A extends xE4.ServiceException {
    static {
      rB(this, "STSServiceException");
    }
    constructor(B) {
      super(B);
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var c50 = rB(A => ({
    ...A,
    ...(A.SecretAccessKey && {
      SecretAccessKey: J82.SENSITIVE_STRING
    })
  }), "CredentialsFilterSensitiveLog");
  var X82 = rB(A => ({
    ...A,
    ...(A.Credentials && {
      Credentials: c50(A.Credentials)
    })
  }), "AssumeRoleResponseFilterSensitiveLog");
  var F82 = class A extends qT {
    static {
      rB(this, "ExpiredTokenException");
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
  var V82 = class A extends qT {
    static {
      rB(this, "MalformedPolicyDocumentException");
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
  var K82 = class A extends qT {
    static {
      rB(this, "PackedPolicyTooLargeException");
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
  var H82 = class A extends qT {
    static {
      rB(this, "RegionDisabledException");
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
  var z82 = class A extends qT {
    static {
      rB(this, "IDPRejectedClaimException");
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
  var D82 = class A extends qT {
    static {
      rB(this, "InvalidIdentityTokenException");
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
  var C82 = rB(A => ({
    ...A,
    ...(A.WebIdentityToken && {
      WebIdentityToken: J82.SENSITIVE_STRING
    })
  }), "AssumeRoleWithWebIdentityRequestFilterSensitiveLog");
  var U82 = rB(A => ({
    ...A,
    ...(A.Credentials && {
      Credentials: c50(A.Credentials)
    })
  }), "AssumeRoleWithWebIdentityResponseFilterSensitiveLog");
  var E82 = class A extends qT {
    static {
      rB(this, "IDPCommunicationErrorException");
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
  var l50 = SW();
  var vE4 = BV();
  var w8 = u4();
  var bE4 = rB(async (A, B) => {
    let Q = M82;
    let Z;
    Z = P82({
      ...nE4(A, B),
      [R82]: V$4,
      [T82]: O82
    });
    return L82(B, Q, "/", undefined, Z);
  }, "se_AssumeRoleCommand");
  var fE4 = rB(async (A, B) => {
    let Q = M82;
    let Z;
    Z = P82({
      ...aE4(A, B),
      [R82]: K$4,
      [T82]: O82
    });
    return L82(B, Q, "/", undefined, Z);
  }, "se_AssumeRoleWithWebIdentityCommand");
  var hE4 = rB(async (A, B) => {
    if (A.statusCode >= 300) {
      return $82(A, B);
    }
    let Q = await l50.parseXmlBody(A.body, B);
    let Z = {};
    Z = B$4(Q.AssumeRoleResult, B);
    return {
      $metadata: NT(A),
      ...Z
    };
  }, "de_AssumeRoleCommand");
  var gE4 = rB(async (A, B) => {
    if (A.statusCode >= 300) {
      return $82(A, B);
    }
    let Q = await l50.parseXmlBody(A.body, B);
    let Z = {};
    Z = Q$4(Q.AssumeRoleWithWebIdentityResult, B);
    return {
      $metadata: NT(A),
      ...Z
    };
  }, "de_AssumeRoleWithWebIdentityCommand");
  var $82 = rB(async (A, B) => {
    let Q = {
      ...A,
      body: await l50.parseXmlErrorBody(A.body, B)
    };
    let Z = H$4(A, Q.body);
    switch (Z) {
      case "ExpiredTokenException":
      case "com.amazonaws.sts#ExpiredTokenException":
        throw await uE4(Q, B);
      case "MalformedPolicyDocument":
      case "com.amazonaws.sts#MalformedPolicyDocumentException":
        throw await lE4(Q, B);
      case "PackedPolicyTooLarge":
      case "com.amazonaws.sts#PackedPolicyTooLargeException":
        throw await pE4(Q, B);
      case "RegionDisabledException":
      case "com.amazonaws.sts#RegionDisabledException":
        throw await iE4(Q, B);
      case "IDPCommunicationError":
      case "com.amazonaws.sts#IDPCommunicationErrorException":
        throw await mE4(Q, B);
      case "IDPRejectedClaim":
      case "com.amazonaws.sts#IDPRejectedClaimException":
        throw await dE4(Q, B);
      case "InvalidIdentityToken":
      case "com.amazonaws.sts#InvalidIdentityTokenException":
        throw await cE4(Q, B);
      default:
        let G = Q.body;
        return F$4({
          output: A,
          parsedBody: G.Error,
          errorCode: Z
        });
    }
  }, "de_CommandError");
  var uE4 = rB(async (A, B) => {
    let Q = A.body;
    let Z = Z$4(Q.Error, B);
    let G = new F82({
      $metadata: NT(A),
      ...Z
    });
    return w8.decorateServiceException(G, Q);
  }, "de_ExpiredTokenExceptionRes");
  var mE4 = rB(async (A, B) => {
    let Q = A.body;
    let Z = G$4(Q.Error, B);
    let G = new E82({
      $metadata: NT(A),
      ...Z
    });
    return w8.decorateServiceException(G, Q);
  }, "de_IDPCommunicationErrorExceptionRes");
  var dE4 = rB(async (A, B) => {
    let Q = A.body;
    let Z = Y$4(Q.Error, B);
    let G = new z82({
      $metadata: NT(A),
      ...Z
    });
    return w8.decorateServiceException(G, Q);
  }, "de_IDPRejectedClaimExceptionRes");
  var cE4 = rB(async (A, B) => {
    let Q = A.body;
    let Z = I$4(Q.Error, B);
    let G = new D82({
      $metadata: NT(A),
      ...Z
    });
    return w8.decorateServiceException(G, Q);
  }, "de_InvalidIdentityTokenExceptionRes");
  var lE4 = rB(async (A, B) => {
    let Q = A.body;
    let Z = W$4(Q.Error, B);
    let G = new V82({
      $metadata: NT(A),
      ...Z
    });
    return w8.decorateServiceException(G, Q);
  }, "de_MalformedPolicyDocumentExceptionRes");
  var pE4 = rB(async (A, B) => {
    let Q = A.body;
    let Z = J$4(Q.Error, B);
    let G = new K82({
      $metadata: NT(A),
      ...Z
    });
    return w8.decorateServiceException(G, Q);
  }, "de_PackedPolicyTooLargeExceptionRes");
  var iE4 = rB(async (A, B) => {
    let Q = A.body;
    let Z = X$4(Q.Error, B);
    let G = new H82({
      $metadata: NT(A),
      ...Z
    });
    return w8.decorateServiceException(G, Q);
  }, "de_RegionDisabledExceptionRes");
  var nE4 = rB((A, B) => {
    let Q = {};
    if (A[ts] != null) {
      Q[ts] = A[ts];
    }
    if (A[es] != null) {
      Q[es] = A[es];
    }
    if (A[rs] != null) {
      let Z = w82(A[rs], B);
      if (A[rs]?.length === 0) {
        Q.PolicyArns = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `PolicyArns.${G}`;
        Q[I] = Y;
      });
    }
    if (A[ss] != null) {
      Q[ss] = A[ss];
    }
    if (A[as] != null) {
      Q[as] = A[as];
    }
    if (A[x50] != null) {
      let Z = A$4(A[x50], B);
      if (A[x50]?.length === 0) {
        Q.Tags = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `Tags.${G}`;
        Q[I] = Y;
      });
    }
    if (A[b50] != null) {
      let Z = eE4(A[b50], B);
      if (A[b50]?.length === 0) {
        Q.TransitiveTagKeys = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `TransitiveTagKeys.${G}`;
        Q[I] = Y;
      });
    }
    if (A[M50] != null) {
      Q[M50] = A[M50];
    }
    if (A[k50] != null) {
      Q[k50] = A[k50];
    }
    if (A[v50] != null) {
      Q[v50] = A[v50];
    }
    if (A[wT] != null) {
      Q[wT] = A[wT];
    }
    if (A[T50] != null) {
      let Z = oE4(A[T50], B);
      if (A[T50]?.length === 0) {
        Q.ProvidedContexts = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `ProvidedContexts.${G}`;
        Q[I] = Y;
      });
    }
    return Q;
  }, "se_AssumeRoleRequest");
  var aE4 = rB((A, B) => {
    let Q = {};
    if (A[ts] != null) {
      Q[ts] = A[ts];
    }
    if (A[es] != null) {
      Q[es] = A[es];
    }
    if (A[h50] != null) {
      Q[h50] = A[h50];
    }
    if (A[P50] != null) {
      Q[P50] = A[P50];
    }
    if (A[rs] != null) {
      let Z = w82(A[rs], B);
      if (A[rs]?.length === 0) {
        Q.PolicyArns = [];
      }
      Object.entries(Z).forEach(([G, Y]) => {
        let I = `PolicyArns.${G}`;
        Q[I] = Y;
      });
    }
    if (A[ss] != null) {
      Q[ss] = A[ss];
    }
    if (A[as] != null) {
      Q[as] = A[as];
    }
    return Q;
  }, "se_AssumeRoleWithWebIdentityRequest");
  var w82 = rB((A, B) => {
    let Q = {};
    let Z = 1;
    for (let G of A) {
      if (G === null) {
        continue;
      }
      let Y = sE4(G, B);
      Object.entries(Y).forEach(([I, W]) => {
        Q[`member.${Z}.${I}`] = W;
      });
      Z++;
    }
    return Q;
  }, "se_policyDescriptorListType");
  var sE4 = rB((A, B) => {
    let Q = {};
    if (A[g50] != null) {
      Q[g50] = A[g50];
    }
    return Q;
  }, "se_PolicyDescriptorType");
  var rE4 = rB((A, B) => {
    let Q = {};
    if (A[R50] != null) {
      Q[R50] = A[R50];
    }
    if (A[N50] != null) {
      Q[N50] = A[N50];
    }
    return Q;
  }, "se_ProvidedContext");
  var oE4 = rB((A, B) => {
    let Q = {};
    let Z = 1;
    for (let G of A) {
      if (G === null) {
        continue;
      }
      let Y = rE4(G, B);
      Object.entries(Y).forEach(([I, W]) => {
        Q[`member.${Z}.${I}`] = W;
      });
      Z++;
    }
    return Q;
  }, "se_ProvidedContextsListType");
  var tE4 = rB((A, B) => {
    let Q = {};
    if (A[O50] != null) {
      Q[O50] = A[O50];
    }
    if (A[f50] != null) {
      Q[f50] = A[f50];
    }
    return Q;
  }, "se_Tag");
  var eE4 = rB((A, B) => {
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
  var A$4 = rB((A, B) => {
    let Q = {};
    let Z = 1;
    for (let G of A) {
      if (G === null) {
        continue;
      }
      let Y = tE4(G, B);
      Object.entries(Y).forEach(([I, W]) => {
        Q[`member.${Z}.${I}`] = W;
      });
      Z++;
    }
    return Q;
  }, "se_tagListType");
  var q82 = rB((A, B) => {
    let Q = {};
    if (A[$50] != null) {
      Q[$50] = w8.expectString(A[$50]);
    }
    if (A[w50] != null) {
      Q[w50] = w8.expectString(A[w50]);
    }
    return Q;
  }, "de_AssumedRoleUser");
  var B$4 = rB((A, B) => {
    let Q = {};
    if (A[ns] != null) {
      Q[ns] = N82(A[ns], B);
    }
    if (A[is] != null) {
      Q[is] = q82(A[is], B);
    }
    if (A[os] != null) {
      Q[os] = w8.strictParseInt32(A[os]);
    }
    if (A[wT] != null) {
      Q[wT] = w8.expectString(A[wT]);
    }
    return Q;
  }, "de_AssumeRoleResponse");
  var Q$4 = rB((A, B) => {
    let Q = {};
    if (A[ns] != null) {
      Q[ns] = N82(A[ns], B);
    }
    if (A[y50] != null) {
      Q[y50] = w8.expectString(A[y50]);
    }
    if (A[is] != null) {
      Q[is] = q82(A[is], B);
    }
    if (A[os] != null) {
      Q[os] = w8.strictParseInt32(A[os]);
    }
    if (A[S50] != null) {
      Q[S50] = w8.expectString(A[S50]);
    }
    if (A[q50] != null) {
      Q[q50] = w8.expectString(A[q50]);
    }
    if (A[wT] != null) {
      Q[wT] = w8.expectString(A[wT]);
    }
    return Q;
  }, "de_AssumeRoleWithWebIdentityResponse");
  var N82 = rB((A, B) => {
    let Q = {};
    if (A[E50] != null) {
      Q[E50] = w8.expectString(A[E50]);
    }
    if (A[j50] != null) {
      Q[j50] = w8.expectString(A[j50]);
    }
    if (A[_50] != null) {
      Q[_50] = w8.expectString(A[_50]);
    }
    if (A[L50] != null) {
      Q[L50] = w8.expectNonNull(w8.parseRfc3339DateTimeWithOffset(A[L50]));
    }
    return Q;
  }, "de_Credentials");
  var Z$4 = rB((A, B) => {
    let Q = {};
    if (A[IY] != null) {
      Q[IY] = w8.expectString(A[IY]);
    }
    return Q;
  }, "de_ExpiredTokenException");
  var G$4 = rB((A, B) => {
    let Q = {};
    if (A[IY] != null) {
      Q[IY] = w8.expectString(A[IY]);
    }
    return Q;
  }, "de_IDPCommunicationErrorException");
  var Y$4 = rB((A, B) => {
    let Q = {};
    if (A[IY] != null) {
      Q[IY] = w8.expectString(A[IY]);
    }
    return Q;
  }, "de_IDPRejectedClaimException");
  var I$4 = rB((A, B) => {
    let Q = {};
    if (A[IY] != null) {
      Q[IY] = w8.expectString(A[IY]);
    }
    return Q;
  }, "de_InvalidIdentityTokenException");
  var W$4 = rB((A, B) => {
    let Q = {};
    if (A[IY] != null) {
      Q[IY] = w8.expectString(A[IY]);
    }
    return Q;
  }, "de_MalformedPolicyDocumentException");
  var J$4 = rB((A, B) => {
    let Q = {};
    if (A[IY] != null) {
      Q[IY] = w8.expectString(A[IY]);
    }
    return Q;
  }, "de_PackedPolicyTooLargeException");
  var X$4 = rB((A, B) => {
    let Q = {};
    if (A[IY] != null) {
      Q[IY] = w8.expectString(A[IY]);
    }
    return Q;
  }, "de_RegionDisabledException");
  var NT = rB(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var F$4 = w8.withBaseException(qT);
  var L82 = rB(async (A, B, Q, Z, G) => {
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
    return new vE4.HttpRequest(X);
  }, "buildHttpRpcRequest");
  var M82 = {
    "content-type": "application/x-www-form-urlencoded"
  };
  var O82 = "2011-06-15";
  var R82 = "Action";
  var E50 = "AccessKeyId";
  var V$4 = "AssumeRole";
  var $50 = "AssumedRoleId";
  var is = "AssumedRoleUser";
  var K$4 = "AssumeRoleWithWebIdentity";
  var w50 = "Arn";
  var q50 = "Audience";
  var ns = "Credentials";
  var N50 = "ContextAssertion";
  var as = "DurationSeconds";
  var L50 = "Expiration";
  var M50 = "ExternalId";
  var O50 = "Key";
  var ss = "Policy";
  var rs = "PolicyArns";
  var R50 = "ProviderArn";
  var T50 = "ProvidedContexts";
  var P50 = "ProviderId";
  var os = "PackedPolicySize";
  var S50 = "Provider";
  var ts = "RoleArn";
  var es = "RoleSessionName";
  var j50 = "SecretAccessKey";
  var y50 = "SubjectFromWebIdentityToken";
  var wT = "SourceIdentity";
  var k50 = "SerialNumber";
  var _50 = "SessionToken";
  var x50 = "Tags";
  var v50 = "TokenCode";
  var b50 = "TransitiveTagKeys";
  var T82 = "Version";
  var f50 = "Value";
  var h50 = "WebIdentityToken";
  var g50 = "arn";
  var IY = "message";
  var P82 = rB(A => Object.entries(A).map(([B, Q]) => w8.extendedEncodeURIComponent(B) + "=" + w8.extendedEncodeURIComponent(Q)).join("&"), "buildFormUrlencodedString");
  var H$4 = rB((A, B) => {
    if (B.Error?.Code !== undefined) {
      return B.Error.Code;
    }
    if (A.statusCode == 404) {
      return "NotFound";
    }
  }, "loadQueryErrorCode");
  var p50 = class extends kE4.Command.classBuilder().ep(_E4.commonParams).m(function (A, B, Q, Z) {
    return [yE4.getSerdePlugin(Q, this.serialize, this.deserialize), jE4.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSSecurityTokenServiceV20110615", "AssumeRole", {}).n("STSClient", "AssumeRoleCommand").f(undefined, X82).ser(bE4).de(hE4).build() {
    static {
      rB(this, "AssumeRoleCommand");
    }
  };
  var z$4 = y6();
  var D$4 = S7();
  var C$4 = u4();
  var U$4 = E51();
  var i50 = class extends C$4.Command.classBuilder().ep(U$4.commonParams).m(function (A, B, Q, Z) {
    return [D$4.getSerdePlugin(Q, this.serialize, this.deserialize), z$4.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AWSSecurityTokenServiceV20110615", "AssumeRoleWithWebIdentity", {}).n("STSClient", "AssumeRoleWithWebIdentityCommand").f(C82, U82).ser(fE4).de(gE4).build() {
    static {
      rB(this, "AssumeRoleWithWebIdentityCommand");
    }
  };
  var E$4 = U51();
  var $$4 = {
    AssumeRoleCommand: p50,
    AssumeRoleWithWebIdentityCommand: i50
  };
  var S82 = class extends E$4.STSClient {
    static {
      rB(this, "STS");
    }
  };
  SE4.createAggregatedClient($$4, S82);
  var w$4 = E51();
  var m50 = pC();
  var W82 = "us-east-1";
  var j82 = rB(A => {
    if (typeof A?.Arn === "string") {
      let B = A.Arn.split(":");
      if (B.length > 4 && B[4] !== "") {
        return B[4];
      }
    }
    return;
  }, "getAccountIdFromAssumedRoleUser");
  var y82 = rB(async (A, B, Q) => {
    let Z = typeof A === "function" ? await A() : A;
    let G = typeof B === "function" ? await B() : B;
    Q?.debug?.("@aws-sdk/client-sts::resolveRegion", "accepting first of:", `${Z} (provider)`, `${G} (parent client)`, `${W82} (STS default)`);
    return Z ?? G ?? W82;
  }, "resolveRegion");
  var q$4 = rB((A, B) => {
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
        let z = await y82(V, A?.parentClientConfig?.region, H);
        let D = !k82(K);
        Q = new B({
          profile: A?.parentClientConfig?.profile,
          credentialDefaultProvider: rB(() => async () => Z, "credentialDefaultProvider"),
          region: z,
          requestHandler: D ? K : undefined,
          logger: F
        });
      }
      let {
        Credentials: I,
        AssumedRoleUser: W
      } = await Q.send(new p50(Y));
      if (!I || !I.AccessKeyId || !I.SecretAccessKey) {
        throw new Error(`Invalid response from STS.assumeRole call with role ${Y.RoleArn}`);
      }
      let J = j82(W);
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
      m50.setCredentialFeature(X, "CREDENTIALS_STS_ASSUME_ROLE", "i");
      return X;
    };
  }, "getDefaultRoleAssumer");
  var N$4 = rB((A, B) => {
    let Q;
    return async Z => {
      if (!Q) {
        let {
          logger: J = A?.parentClientConfig?.logger,
          region: X,
          requestHandler: F = A?.parentClientConfig?.requestHandler,
          credentialProviderLogger: V
        } = A;
        let K = await y82(X, A?.parentClientConfig?.region, V);
        let H = !k82(F);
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
      } = await Q.send(new i50(Z));
      if (!G || !G.AccessKeyId || !G.SecretAccessKey) {
        throw new Error(`Invalid response from STS.assumeRoleWithWebIdentity call with role ${Z.RoleArn}`);
      }
      let I = j82(Y);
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
        m50.setCredentialFeature(W, "RESOLVED_ACCOUNT_ID", "T");
      }
      m50.setCredentialFeature(W, "CREDENTIALS_STS_ASSUME_ROLE_WEB_ID", "k");
      return W;
    };
  }, "getDefaultRoleAssumerWithWebIdentity");
  var k82 = rB(A => {
    return A?.metadata?.handlerProtocol === "h2";
  }, "isH2");
  var _82 = U51();
  var x82 = rB((A, B) => {
    if (!B) {
      return A;
    } else {
      return class Q extends A {
        static {
          rB(this, "CustomizableSTSClient");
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
  var v82 = rB((A = {}, B) => q$4(A, x82(_82.STSClient, B)), "getDefaultRoleAssumer");
  var b82 = rB((A = {}, B) => N$4(A, x82(_82.STSClient, B)), "getDefaultRoleAssumerWithWebIdentity");
  var L$4 = rB(A => B => A({
    roleAssumer: v82(B),
    roleAssumerWithWebIdentity: b82(B),
    ...B
  }), "decorateDefaultCredentialProvider");
}