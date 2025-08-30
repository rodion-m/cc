(VE8, ClA) => {
  var {
    create: c04,
    defineProperty: v41,
    getOwnPropertyDescriptor: l04,
    getOwnPropertyNames: p04,
    getPrototypeOf: i04
  } = Object;
  var n04 = Object.prototype.hasOwnProperty;
  var Dk = (A, B) => v41(A, "name", {
    value: B,
    configurable: true
  });
  var a04 = (A, B) => {
    for (var Q in B) {
      v41(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var KlA = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of p04(B)) {
        if (!n04.call(A, G) && G !== Q) {
          v41(A, G, {
            get: () => B[G],
            enumerable: !(Z = l04(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var HlA = (A, B, Q) => {
    Q = A != null ? c04(i04(A)) : {};
    return KlA(B || !A || !A.__esModule ? v41(Q, "default", {
      value: A,
      enumerable: true
    }) : Q, A);
  };
  var s04 = A => KlA(v41({}, "__esModule", {
    value: true
  }), A);
  var zlA = {};
  a04(zlA, {
    fromSso: () => DlA,
    fromStatic: () => QA4,
    nodeProvider: () => ZA4
  });
  ClA.exports = s04(zlA);
  var r04 = 300000;
  var CB0 = "To refresh this SSO session run 'aws sso login' with the corresponding profile.";
  var o04 = Dk(async (A, B = {}) => {
    let {
      SSOOIDCClient: Q
    } = await Promise.resolve().then(() => HlA(DB0()));
    return new Q(Object.assign({}, B.clientConfig ?? {}, {
      region: A ?? B.clientConfig?.region,
      logger: B.clientConfig?.logger ?? B.parentClientConfig?.logger
    }));
  }, "getSsoOidcClient");
  var t04 = Dk(async (A, B, Q = {}) => {
    let {
      CreateTokenCommand: Z
    } = await Promise.resolve().then(() => HlA(DB0()));
    return (await o04(B, Q)).send(new Z({
      clientId: A.clientId,
      clientSecret: A.clientSecret,
      refreshToken: A.refreshToken,
      grantType: "refresh_token"
    }));
  }, "getNewSsoOidcToken");
  var m$ = nB();
  var FlA = Dk(A => {
    if (A.expiration && A.expiration.getTime() < Date.now()) {
      throw new m$.TokenProviderError(`Token is expired. ${CB0}`, false);
    }
  }, "validateTokenExpiry");
  var nh = Dk((A, B, Q = false) => {
    if (typeof B === "undefined") {
      throw new m$.TokenProviderError(`Value not present for '${A}' in SSO Token${Q ? ". Cannot refresh" : ""}. ${CB0}`, false);
    }
  }, "validateTokenKey");
  var x41 = W7();
  var e04 = X1("fs");
  var {
    writeFile: AA4
  } = e04.promises;
  var BA4 = Dk((A, B) => {
    let Q = x41.getSSOTokenFilepath(A);
    let Z = JSON.stringify(B, null, 2);
    return AA4(Q, Z);
  }, "writeSSOTokenToFile");
  var VlA = new Date(0);
  var DlA = Dk((A = {}) => async ({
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
    let Z = await x41.parseKnownFiles(Q);
    let G = x41.getProfileName({
      profile: Q.profile ?? B?.profile
    });
    let Y = Z[G];
    if (!Y) {
      throw new m$.TokenProviderError(`Profile '${G}' could not be found in shared credentials file.`, false);
    } else if (!Y.sso_session) {
      throw new m$.TokenProviderError(`Profile '${G}' is missing required property 'sso_session'.`);
    }
    let I = Y.sso_session;
    let J = (await x41.loadSsoSessionData(Q))[I];
    if (!J) {
      throw new m$.TokenProviderError(`Sso session '${I}' could not be found in shared credentials file.`, false);
    }
    for (let D of ["sso_start_url", "sso_region"]) {
      if (!J[D]) {
        throw new m$.TokenProviderError(`Sso session '${I}' is missing required property '${D}'.`, false);
      }
    }
    let {
      sso_start_url: X,
      sso_region: F
    } = J;
    let V;
    try {
      V = await x41.getSSOTokenFromFile(I);
    } catch (D) {
      throw new m$.TokenProviderError(`The SSO session token associated with profile=${G} was not found or is invalid. ${CB0}`, false);
    }
    nh("accessToken", V.accessToken);
    nh("expiresAt", V.expiresAt);
    let {
      accessToken: K,
      expiresAt: H
    } = V;
    let z = {
      token: K,
      expiration: new Date(H)
    };
    if (z.expiration.getTime() - Date.now() > r04) {
      return z;
    }
    if (Date.now() - VlA.getTime() < 30000) {
      FlA(z);
      return z;
    }
    nh("clientId", V.clientId, true);
    nh("clientSecret", V.clientSecret, true);
    nh("refreshToken", V.refreshToken, true);
    try {
      VlA.setTime(Date.now());
      let D = await t04(V, F, Q);
      nh("accessToken", D.accessToken);
      nh("expiresIn", D.expiresIn);
      let C = new Date(Date.now() + D.expiresIn * 1000);
      try {
        await BA4(I, {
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
      FlA(z);
      return z;
    }
  }, "fromSso");
  var QA4 = Dk(({
    token: A,
    logger: B
  }) => async () => {
    B?.debug("@aws-sdk/token-providers - fromStatic");
    if (!A || !A.token) {
      throw new m$.TokenProviderError("Please pass a valid token to fromStatic", false);
    }
    return A;
  }, "fromStatic");
  var ZA4 = Dk((A = {}) => m$.memoize(m$.chain(DlA(A), async () => {
    throw new m$.TokenProviderError("Could not load token from any providers", false);
  }), B => B.expiration !== undefined && B.expiration.getTime() - Date.now() < 300000, B => B.expiration !== undefined), "nodeProvider");
}