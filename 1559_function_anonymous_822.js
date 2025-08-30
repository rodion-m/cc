(UV8, rCA) => {
  var {
    defineProperty: AC1,
    getOwnPropertyDescriptor: Oz9,
    getOwnPropertyNames: Rz9
  } = Object;
  var Tz9 = Object.prototype.hasOwnProperty;
  var YZ = (A, B) => AC1(A, "name", {
    value: B,
    configurable: true
  });
  var Pz9 = (A, B) => {
    for (var Q in B) {
      AC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Sz9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Rz9(B)) {
        if (!Tz9.call(A, G) && G !== Q) {
          AC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Oz9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var jz9 = A => Sz9(AC1({}, "__esModule", {
    value: true
  }), A);
  var hCA = {};
  Pz9(hCA, {
    DefaultIdentityProviderConfig: () => cz9,
    EXPIRATION_MS: () => aCA,
    HttpApiKeyAuthSigner: () => lz9,
    HttpBearerAuthSigner: () => pz9,
    NoAuthSigner: () => iz9,
    createIsIdentityExpiredFunction: () => nCA,
    createPaginator: () => pCA,
    doesIdentityRequireRefresh: () => sCA,
    getHttpAuthSchemeEndpointRuleSetPlugin: () => _z9,
    getHttpAuthSchemePlugin: () => vz9,
    getHttpSigningPlugin: () => hz9,
    getSmithyContext: () => yz9,
    httpAuthSchemeEndpointRuleSetMiddlewareOptions: () => mCA,
    httpAuthSchemeMiddleware: () => Pt1,
    httpAuthSchemeMiddlewareOptions: () => dCA,
    httpSigningMiddleware: () => cCA,
    httpSigningMiddlewareOptions: () => lCA,
    isIdentityExpired: () => nz9,
    memoizeIdentityProvider: () => az9,
    normalizeProvider: () => gz9,
    requestBuilder: () => dz9.requestBuilder,
    setFeature: () => iCA
  });
  rCA.exports = jz9(hCA);
  var eD1 = go1();
  var yz9 = YZ(A => A[eD1.SMITHY_CONTEXT_KEY] ||= {}, "getSmithyContext");
  var gCA = D8();
  var kz9 = YZ((A, B) => {
    if (!B || B.length === 0) {
      return A;
    }
    let Q = [];
    for (let Z of B) {
      for (let G of A) {
        if (G.schemeId.split("#")[1] === Z) {
          Q.push(G);
        }
      }
    }
    for (let Z of A) {
      if (!Q.find(({
        schemeId: G
      }) => G === Z.schemeId)) {
        Q.push(Z);
      }
    }
    return Q;
  }, "resolveAuthOptions");
  function uCA(A) {
    let B = new Map();
    for (let Q of A) {
      B.set(Q.schemeId, Q);
    }
    return B;
  }
  YZ(uCA, "convertHttpAuthSchemesToMap");
  var Pt1 = YZ((A, B) => (Q, Z) => async G => {
    let Y = A.httpAuthSchemeProvider(await B.httpAuthSchemeParametersProvider(A, Z, G.input));
    let I = A.authSchemePreference ? await A.authSchemePreference() : [];
    let W = kz9(Y, I);
    let J = uCA(A.httpAuthSchemes);
    let X = gCA.getSmithyContext(Z);
    let F = [];
    for (let V of W) {
      let K = J.get(V.schemeId);
      if (!K) {
        F.push(`HttpAuthScheme \`${V.schemeId}\` was not enabled for this service.`);
        continue;
      }
      let H = K.identityProvider(await B.identityProviderConfigProvider(A));
      if (!H) {
        F.push(`HttpAuthScheme \`${V.schemeId}\` did not have an IdentityProvider configured.`);
        continue;
      }
      let {
        identityProperties: z = {},
        signingProperties: D = {}
      } = V.propertiesExtractor?.(A, Z) || {};
      V.identityProperties = Object.assign(V.identityProperties || {}, z);
      V.signingProperties = Object.assign(V.signingProperties || {}, D);
      X.selectedHttpAuthScheme = {
        httpAuthOption: V,
        identity: await H(V.identityProperties),
        signer: K.signer
      };
      break;
    }
    if (!X.selectedHttpAuthScheme) {
      throw new Error(F.join(`
`));
    }
    return Q(G);
  }, "httpAuthSchemeMiddleware");
  var mCA = {
    step: "serialize",
    tags: ["HTTP_AUTH_SCHEME"],
    name: "httpAuthSchemeMiddleware",
    override: true,
    relation: "before",
    toMiddleware: "endpointV2Middleware"
  };
  var _z9 = YZ((A, {
    httpAuthSchemeParametersProvider: B,
    identityProviderConfigProvider: Q
  }) => ({
    applyToStack: Z => {
      Z.addRelativeTo(Pt1(A, {
        httpAuthSchemeParametersProvider: B,
        identityProviderConfigProvider: Q
      }), mCA);
    }
  }), "getHttpAuthSchemeEndpointRuleSetPlugin");
  var xz9 = S7();
  var dCA = {
    step: "serialize",
    tags: ["HTTP_AUTH_SCHEME"],
    name: "httpAuthSchemeMiddleware",
    override: true,
    relation: "before",
    toMiddleware: xz9.serializerMiddlewareOption.name
  };
  var vz9 = YZ((A, {
    httpAuthSchemeParametersProvider: B,
    identityProviderConfigProvider: Q
  }) => ({
    applyToStack: Z => {
      Z.addRelativeTo(Pt1(A, {
        httpAuthSchemeParametersProvider: B,
        identityProviderConfigProvider: Q
      }), dCA);
    }
  }), "getHttpAuthSchemePlugin");
  var St1 = Mh();
  var bz9 = YZ(A => B => {
    throw B;
  }, "defaultErrorHandler");
  var fz9 = YZ((A, B) => {}, "defaultSuccessHandler");
  var cCA = YZ(A => (B, Q) => async Z => {
    if (!St1.HttpRequest.isInstance(Z.request)) {
      return B(Z);
    }
    let Y = gCA.getSmithyContext(Q).selectedHttpAuthScheme;
    if (!Y) {
      throw new Error("No HttpAuthScheme was selected: unable to sign request");
    }
    let {
      httpAuthOption: {
        signingProperties: I = {}
      },
      identity: W,
      signer: J
    } = Y;
    let X = await B({
      ...Z,
      request: await J.sign(Z.request, W, I)
    }).catch((J.errorHandler || bz9)(I));
    (J.successHandler || fz9)(X.response, I);
    return X;
  }, "httpSigningMiddleware");
  var lCA = {
    step: "finalizeRequest",
    tags: ["HTTP_SIGNING"],
    name: "httpSigningMiddleware",
    aliases: ["apiKeyMiddleware", "tokenMiddleware", "awsAuthMiddleware"],
    override: true,
    relation: "after",
    toMiddleware: "retryMiddleware"
  };
  var hz9 = YZ(A => ({
    applyToStack: B => {
      B.addRelativeTo(cCA(A), lCA);
    }
  }), "getHttpSigningPlugin");
  var gz9 = YZ(A => {
    if (typeof A === "function") {
      return A;
    }
    let B = Promise.resolve(A);
    return () => B;
  }, "normalizeProvider");
  var uz9 = YZ(async (A, B, Q, Z = Y => Y, ...G) => {
    let Y = new A(Q);
    Y = Z(Y) ?? Y;
    return await B.send(Y, ...G);
  }, "makePagedClientRequest");
  function pCA(A, B, Q, Z, G) {
    return YZ(async function* Y(I, W, ...J) {
      let X = W;
      let F = I.startingToken ?? X[Q];
      let V = true;
      let K;
      while (V) {
        X[Q] = F;
        if (G) {
          X[G] = X[G] ?? I.pageSize;
        }
        if (I.client instanceof A) {
          K = await uz9(B, I.client, W, I.withCommand, ...J);
        } else {
          throw new Error(`Invalid client, expected instance of ${A.name}`);
        }
        yield K;
        let H = F;
        F = mz9(K, Z);
        V = !!F && (!I.stopOnSameToken || F !== H);
      }
      return;
    }, "paginateOperation");
  }
  YZ(pCA, "createPaginator");
  var mz9 = YZ((A, B) => {
    let Q = A;
    let Z = B.split(".");
    for (let G of Z) {
      if (!Q || typeof Q !== "object") {
        return;
      }
      Q = Q[G];
    }
    return Q;
  }, "get");
  var dz9 = j6();
  function iCA(A, B, Q) {
    if (!A.__smithy_context) {
      A.__smithy_context = {
        features: {}
      };
    } else if (!A.__smithy_context.features) {
      A.__smithy_context.features = {};
    }
    A.__smithy_context.features[B] = Q;
  }
  YZ(iCA, "setFeature");
  var cz9 = class {
    constructor(A) {
      this.authSchemes = new Map();
      for (let [B, Q] of Object.entries(A)) {
        if (Q !== undefined) {
          this.authSchemes.set(B, Q);
        }
      }
    }
    static {
      YZ(this, "DefaultIdentityProviderConfig");
    }
    getIdentityProvider(A) {
      return this.authSchemes.get(A);
    }
  };
  var lz9 = class {
    static {
      YZ(this, "HttpApiKeyAuthSigner");
    }
    async sign(A, B, Q) {
      if (!Q) {
        throw new Error("request could not be signed with `apiKey` since the `name` and `in` signer properties are missing");
      }
      if (!Q.name) {
        throw new Error("request could not be signed with `apiKey` since the `name` signer property is missing");
      }
      if (!Q.in) {
        throw new Error("request could not be signed with `apiKey` since the `in` signer property is missing");
      }
      if (!B.apiKey) {
        throw new Error("request could not be signed with `apiKey` since the `apiKey` is not defined");
      }
      let Z = St1.HttpRequest.clone(A);
      if (Q.in === eD1.HttpApiKeyAuthLocation.QUERY) {
        Z.query[Q.name] = B.apiKey;
      } else if (Q.in === eD1.HttpApiKeyAuthLocation.HEADER) {
        Z.headers[Q.name] = Q.scheme ? `${Q.scheme} ${B.apiKey}` : B.apiKey;
      } else {
        throw new Error("request can only be signed with `apiKey` locations `query` or `header`, but found: `" + Q.in + "`");
      }
      return Z;
    }
  };
  var pz9 = class {
    static {
      YZ(this, "HttpBearerAuthSigner");
    }
    async sign(A, B, Q) {
      let Z = St1.HttpRequest.clone(A);
      if (!B.token) {
        throw new Error("request could not be signed with `token` since the `token` is not defined");
      }
      Z.headers.Authorization = `Bearer ${B.token}`;
      return Z;
    }
  };
  var iz9 = class {
    static {
      YZ(this, "NoAuthSigner");
    }
    async sign(A, B, Q) {
      return A;
    }
  };
  var nCA = YZ(A => B => sCA(B) && B.expiration.getTime() - Date.now() < A, "createIsIdentityExpiredFunction");
  var aCA = 300000;
  var nz9 = nCA(aCA);
  var sCA = YZ(A => A.expiration !== undefined, "doesIdentityRequireRefresh");
  var az9 = YZ((A, B, Q) => {
    if (A === undefined) {
      return;
    }
    let Z = typeof A !== "function" ? async () => Promise.resolve(A) : A;
    let G;
    let Y;
    let I;
    let W = false;
    let J = YZ(async X => {
      if (!Y) {
        Y = Z(X);
      }
      try {
        G = await Y;
        I = true;
        W = false;
      } finally {
        Y = undefined;
      }
      return G;
    }, "coalesceProvider");
    if (B === undefined) {
      return async X => {
        if (!I || X?.forceRefresh) {
          G = await J(X);
        }
        return G;
      };
    }
    return async X => {
      if (!I || X?.forceRefresh) {
        G = await J(X);
      }
      if (W) {
        return G;
      }
      if (!Q(G)) {
        W = true;
        return G;
      }
      if (B(G)) {
        await J(X);
        return G;
      }
      return G;
    };
  }, "memoizeIdentityProvider");
}