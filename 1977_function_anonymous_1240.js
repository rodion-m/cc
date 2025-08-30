(QR8, TX2) => {
  var {
    create: yj4,
    defineProperty: f51,
    getOwnPropertyDescriptor: kj4,
    getOwnPropertyNames: _j4,
    getPrototypeOf: xj4
  } = Object;
  var vj4 = Object.prototype.hasOwnProperty;
  var gT = (A, B) => f51(A, "name", {
    value: B,
    configurable: true
  });
  var bj4 = (A, B) => {
    for (var Q in B) {
      f51(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var LX2 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of _j4(B)) {
        if (!vj4.call(A, G) && G !== Q) {
          f51(A, G, {
            get: () => B[G],
            enumerable: !(Z = kj4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var MX2 = (A, B, Q) => {
    Q = A != null ? yj4(xj4(A)) : {};
    return LX2(B || !A || !A.__esModule ? f51(Q, "default", {
      value: A,
      enumerable: true
    }) : Q, A);
  };
  var fj4 = A => LX2(f51({}, "__esModule", {
    value: true
  }), A);
  var OX2 = {};
  bj4(OX2, {
    fromEnvSigningName: () => uj4,
    fromSso: () => RX2,
    fromStatic: () => nj4,
    nodeProvider: () => aj4
  });
  TX2.exports = fj4(OX2);
  var hj4 = Aw();
  var gj4 = z70();
  var kz = nB();
  var uj4 = gT(({
    logger: A,
    signingName: B
  } = {}) => async () => {
    A?.debug?.("@aws-sdk/token-providers - fromEnvSigningName");
    if (!B) {
      throw new kz.TokenProviderError("Please pass 'signingName' to compute environment variable key", {
        logger: A
      });
    }
    let Q = gj4.getBearerTokenEnvKey(B);
    if (!(Q in process.env)) {
      throw new kz.TokenProviderError(`Token not present in '${Q}' environment variable`, {
        logger: A
      });
    }
    let Z = {
      token: process.env[Q]
    };
    hj4.setTokenFeature(Z, "BEARER_SERVICE_ENV_VARS", "3");
    return Z;
  }, "fromEnvSigningName");
  var mj4 = 300000;
  var Y30 = "To refresh this SSO session run 'aws sso login' with the corresponding profile.";
  var dj4 = gT(async (A, B = {}) => {
    let {
      SSOOIDCClient: Q
    } = await Promise.resolve().then(() => MX2(G30()));
    return new Q(Object.assign({}, B.clientConfig ?? {}, {
      region: A ?? B.clientConfig?.region,
      logger: B.clientConfig?.logger ?? B.parentClientConfig?.logger
    }));
  }, "getSsoOidcClient");
  var cj4 = gT(async (A, B, Q = {}) => {
    let {
      CreateTokenCommand: Z
    } = await Promise.resolve().then(() => MX2(G30()));
    return (await dj4(B, Q)).send(new Z({
      clientId: A.clientId,
      clientSecret: A.clientSecret,
      refreshToken: A.refreshToken,
      grantType: "refresh_token"
    }));
  }, "getNewSsoOidcToken");
  var qX2 = gT(A => {
    if (A.expiration && A.expiration.getTime() < Date.now()) {
      throw new kz.TokenProviderError(`Token is expired. ${Y30}`, false);
    }
  }, "validateTokenExpiry");
  var ug = gT((A, B, Q = false) => {
    if (typeof B === "undefined") {
      throw new kz.TokenProviderError(`Value not present for '${A}' in SSO Token${Q ? ". Cannot refresh" : ""}. ${Y30}`, false);
    }
  }, "validateTokenKey");
  var b51 = W7();
  var lj4 = X1("fs");
  var {
    writeFile: pj4
  } = lj4.promises;
  var ij4 = gT((A, B) => {
    let Q = b51.getSSOTokenFilepath(A);
    let Z = JSON.stringify(B, null, 2);
    return pj4(Q, Z);
  }, "writeSSOTokenToFile");
  var NX2 = new Date(0);
  var RX2 = gT((A = {}) => async ({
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
    let Z = await b51.parseKnownFiles(Q);
    let G = b51.getProfileName({
      profile: Q.profile ?? B?.profile
    });
    let Y = Z[G];
    if (!Y) {
      throw new kz.TokenProviderError(`Profile '${G}' could not be found in shared credentials file.`, false);
    } else if (!Y.sso_session) {
      throw new kz.TokenProviderError(`Profile '${G}' is missing required property 'sso_session'.`);
    }
    let I = Y.sso_session;
    let J = (await b51.loadSsoSessionData(Q))[I];
    if (!J) {
      throw new kz.TokenProviderError(`Sso session '${I}' could not be found in shared credentials file.`, false);
    }
    for (let D of ["sso_start_url", "sso_region"]) {
      if (!J[D]) {
        throw new kz.TokenProviderError(`Sso session '${I}' is missing required property '${D}'.`, false);
      }
    }
    let {
      sso_start_url: X,
      sso_region: F
    } = J;
    let V;
    try {
      V = await b51.getSSOTokenFromFile(I);
    } catch (D) {
      throw new kz.TokenProviderError(`The SSO session token associated with profile=${G} was not found or is invalid. ${Y30}`, false);
    }
    ug("accessToken", V.accessToken);
    ug("expiresAt", V.expiresAt);
    let {
      accessToken: K,
      expiresAt: H
    } = V;
    let z = {
      token: K,
      expiration: new Date(H)
    };
    if (z.expiration.getTime() - Date.now() > mj4) {
      return z;
    }
    if (Date.now() - NX2.getTime() < 30000) {
      qX2(z);
      return z;
    }
    ug("clientId", V.clientId, true);
    ug("clientSecret", V.clientSecret, true);
    ug("refreshToken", V.refreshToken, true);
    try {
      NX2.setTime(Date.now());
      let D = await cj4(V, F, Q);
      ug("accessToken", D.accessToken);
      ug("expiresIn", D.expiresIn);
      let C = new Date(Date.now() + D.expiresIn * 1000);
      try {
        await ij4(I, {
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
      qX2(z);
      return z;
    }
  }, "fromSso");
  var nj4 = gT(({
    token: A,
    logger: B
  }) => async () => {
    B?.debug("@aws-sdk/token-providers - fromStatic");
    if (!A || !A.token) {
      throw new kz.TokenProviderError("Please pass a valid token to fromStatic", false);
    }
    return A;
  }, "fromStatic");
  var aj4 = gT((A = {}) => kz.memoize(kz.chain(RX2(A), async () => {
    throw new kz.TokenProviderError("Could not load token from any providers", false);
  }), B => B.expiration !== undefined && B.expiration.getTime() - Date.now() < 300000, B => B.expiration !== undefined), "nodeProvider");
}