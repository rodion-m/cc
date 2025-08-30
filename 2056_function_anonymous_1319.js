(iP8, Zq2) => {
  var {
    create: sp4,
    defineProperty: W81,
    getOwnPropertyDescriptor: rp4,
    getOwnPropertyNames: op4,
    getPrototypeOf: tp4
  } = Object;
  var ep4 = Object.prototype.hasOwnProperty;
  var oT = (A, B) => W81(A, "name", {
    value: B,
    configurable: true
  });
  var Ai4 = (A, B) => {
    for (var Q in B) {
      W81(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var ew2 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of op4(B)) {
        if (!ep4.call(A, G) && G !== Q) {
          W81(A, G, {
            get: () => B[G],
            enumerable: !(Z = rp4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Aq2 = (A, B, Q) => {
    Q = A != null ? sp4(tp4(A)) : {};
    return ew2(B || !A || !A.__esModule ? W81(Q, "default", {
      value: A,
      enumerable: true
    }) : Q, A);
  };
  var Bi4 = A => ew2(W81({}, "__esModule", {
    value: true
  }), A);
  var Bq2 = {};
  Ai4(Bq2, {
    fromEnvSigningName: () => Gi4,
    fromSso: () => Qq2,
    fromStatic: () => Vi4,
    nodeProvider: () => Ki4
  });
  Zq2.exports = Bi4(Bq2);
  var Qi4 = FU();
  var Zi4 = mZ0();
  var gz = nB();
  var Gi4 = oT(({
    logger: A,
    signingName: B
  } = {}) => async () => {
    A?.debug?.("@aws-sdk/token-providers - fromEnvSigningName");
    if (!B) {
      throw new gz.TokenProviderError("Please pass 'signingName' to compute environment variable key", {
        logger: A
      });
    }
    let Q = Zi4.getBearerTokenEnvKey(B);
    if (!(Q in process.env)) {
      throw new gz.TokenProviderError(`Token not present in '${Q}' environment variable`, {
        logger: A
      });
    }
    let Z = {
      token: process.env[Q]
    };
    Qi4.setTokenFeature(Z, "BEARER_SERVICE_ENV_VARS", "3");
    return Z;
  }, "fromEnvSigningName");
  var Yi4 = 300000;
  var IY0 = "To refresh this SSO session run 'aws sso login' with the corresponding profile.";
  var Ii4 = oT(async (A, B = {}) => {
    let {
      SSOOIDCClient: Q
    } = await Promise.resolve().then(() => Aq2(YY0()));
    return new Q(Object.assign({}, B.clientConfig ?? {}, {
      region: A ?? B.clientConfig?.region,
      logger: B.clientConfig?.logger ?? B.parentClientConfig?.logger
    }));
  }, "getSsoOidcClient");
  var Wi4 = oT(async (A, B, Q = {}) => {
    let {
      CreateTokenCommand: Z
    } = await Promise.resolve().then(() => Aq2(YY0()));
    return (await Ii4(B, Q)).send(new Z({
      clientId: A.clientId,
      clientSecret: A.clientSecret,
      refreshToken: A.refreshToken,
      grantType: "refresh_token"
    }));
  }, "getNewSsoOidcToken");
  var ow2 = oT(A => {
    if (A.expiration && A.expiration.getTime() < Date.now()) {
      throw new gz.TokenProviderError(`Token is expired. ${IY0}`, false);
    }
  }, "validateTokenExpiry");
  var og = oT((A, B, Q = false) => {
    if (typeof B === "undefined") {
      throw new gz.TokenProviderError(`Value not present for '${A}' in SSO Token${Q ? ". Cannot refresh" : ""}. ${IY0}`, false);
    }
  }, "validateTokenKey");
  var I81 = W7();
  var Ji4 = X1("fs");
  var {
    writeFile: Xi4
  } = Ji4.promises;
  var Fi4 = oT((A, B) => {
    let Q = I81.getSSOTokenFilepath(A);
    let Z = JSON.stringify(B, null, 2);
    return Xi4(Q, Z);
  }, "writeSSOTokenToFile");
  var tw2 = new Date(0);
  var Qq2 = oT((A = {}) => async ({
    callerClientConfig: B
  } = {}) => {
    let Q = {
      ...A,
      parentClientConfig: {
        ...B,
        ...A.parentClientConfig
      }
    };
    Q.logger?.debug("@aws-sdk/token-providers - fromSso");
    let Z = await I81.parseKnownFiles(Q);
    let G = I81.getProfileName({
      profile: Q.profile ?? B?.profile
    });
    let Y = Z[G];
    if (!Y) {
      throw new gz.TokenProviderError(`Profile '${G}' could not be found in shared credentials file.`, false);
    } else if (!Y.sso_session) {
      throw new gz.TokenProviderError(`Profile '${G}' is missing required property 'sso_session'.`);
    }
    let I = Y.sso_session;
    let J = (await I81.loadSsoSessionData(Q))[I];
    if (!J) {
      throw new gz.TokenProviderError(`Sso session '${I}' could not be found in shared credentials file.`, false);
    }
    for (let D of ["sso_start_url", "sso_region"]) {
      if (!J[D]) {
        throw new gz.TokenProviderError(`Sso session '${I}' is missing required property '${D}'.`, false);
      }
    }
    let {
      sso_start_url: X,
      sso_region: F
    } = J;
    let V;
    try {
      V = await I81.getSSOTokenFromFile(I);
    } catch (D) {
      throw new gz.TokenProviderError(`The SSO session token associated with profile=${G} was not found or is invalid. ${IY0}`, false);
    }
    og("accessToken", V.accessToken);
    og("expiresAt", V.expiresAt);
    let {
      accessToken: K,
      expiresAt: H
    } = V;
    let z = {
      token: K,
      expiration: new Date(H)
    };
    if (z.expiration.getTime() - Date.now() > Yi4) {
      return z;
    }
    if (Date.now() - tw2.getTime() < 30000) {
      ow2(z);
      return z;
    }
    og("clientId", V.clientId, true);
    og("clientSecret", V.clientSecret, true);
    og("refreshToken", V.refreshToken, true);
    try {
      tw2.setTime(Date.now());
      let D = await Wi4(V, F, Q);
      og("accessToken", D.accessToken);
      og("expiresIn", D.expiresIn);
      let C = new Date(Date.now() + D.expiresIn * 1000);
      try {
        await Fi4(I, {
          ...V,
          accessToken: D.accessToken,
          expiresAt: C.toISOString(),
          refreshToken: D.refreshToken
        });
      } catch (w) {}
      return {
        token: D.accessToken,
        expiration: C
      };
    } catch (D) {
      ow2(z);
      return z;
    }
  }, "fromSso");
  var Vi4 = oT(({
    token: A,
    logger: B
  }) => async () => {
    B?.debug("@aws-sdk/token-providers - fromStatic");
    if (!A || !A.token) {
      throw new gz.TokenProviderError("Please pass a valid token to fromStatic", false);
    }
    return A;
  }, "fromStatic");
  var Ki4 = oT((A = {}) => gz.memoize(gz.chain(Qq2(A), async () => {
    throw new gz.TokenProviderError("Could not load token from any providers", false);
  }), B => B.expiration !== undefined && B.expiration.getTime() - Date.now() < 300000, B => B.expiration !== undefined), "nodeProvider");
}