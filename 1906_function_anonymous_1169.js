(uL8, l62) => {
  var {
    create: GU4,
    defineProperty: D51,
    getOwnPropertyDescriptor: YU4,
    getOwnPropertyNames: IU4,
    getPrototypeOf: WU4
  } = Object;
  var JU4 = Object.prototype.hasOwnProperty;
  var $T = (A, B) => D51(A, "name", {
    value: B,
    configurable: true
  });
  var XU4 = (A, B) => {
    for (var Q in B) {
      D51(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var u62 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of IU4(B)) {
        if (!JU4.call(A, G) && G !== Q) {
          D51(A, G, {
            get: () => B[G],
            enumerable: !(Z = YU4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var m62 = (A, B, Q) => {
    Q = A != null ? GU4(WU4(A)) : {};
    return u62(B || !A || !A.__esModule ? D51(Q, "default", {
      value: A,
      enumerable: true
    }) : Q, A);
  };
  var FU4 = A => u62(D51({}, "__esModule", {
    value: true
  }), A);
  var d62 = {};
  XU4(d62, {
    fromEnvSigningName: () => HU4,
    fromSso: () => c62,
    fromStatic: () => wU4,
    nodeProvider: () => qU4
  });
  l62.exports = FU4(d62);
  var VU4 = pC();
  var KU4 = D60();
  var Pz = nB();
  var HU4 = $T(({
    logger: A,
    signingName: B
  } = {}) => async () => {
    A?.debug?.("@aws-sdk/token-providers - fromEnvSigningName");
    if (!B) {
      throw new Pz.TokenProviderError("Please pass 'signingName' to compute environment variable key", {
        logger: A
      });
    }
    let Q = KU4.getBearerTokenEnvKey(B);
    if (!(Q in process.env)) {
      throw new Pz.TokenProviderError(`Token not present in '${Q}' environment variable`, {
        logger: A
      });
    }
    let Z = {
      token: process.env[Q]
    };
    VU4.setTokenFeature(Z, "BEARER_SERVICE_ENV_VARS", "3");
    return Z;
  }, "fromEnvSigningName");
  var zU4 = 300000;
  var I50 = "To refresh this SSO session run 'aws sso login' with the corresponding profile.";
  var DU4 = $T(async (A, B = {}) => {
    let {
      SSOOIDCClient: Q
    } = await Promise.resolve().then(() => m62(Y50()));
    return new Q(Object.assign({}, B.clientConfig ?? {}, {
      region: A ?? B.clientConfig?.region,
      logger: B.clientConfig?.logger ?? B.parentClientConfig?.logger
    }));
  }, "getSsoOidcClient");
  var CU4 = $T(async (A, B, Q = {}) => {
    let {
      CreateTokenCommand: Z
    } = await Promise.resolve().then(() => m62(Y50()));
    return (await DU4(B, Q)).send(new Z({
      clientId: A.clientId,
      clientSecret: A.clientSecret,
      refreshToken: A.refreshToken,
      grantType: "refresh_token"
    }));
  }, "getNewSsoOidcToken");
  var h62 = $T(A => {
    if (A.expiration && A.expiration.getTime() < Date.now()) {
      throw new Pz.TokenProviderError(`Token is expired. ${I50}`, false);
    }
  }, "validateTokenExpiry");
  var Pg = $T((A, B, Q = false) => {
    if (typeof B === "undefined") {
      throw new Pz.TokenProviderError(`Value not present for '${A}' in SSO Token${Q ? ". Cannot refresh" : ""}. ${I50}`, false);
    }
  }, "validateTokenKey");
  var z51 = W7();
  var UU4 = X1("fs");
  var {
    writeFile: EU4
  } = UU4.promises;
  var $U4 = $T((A, B) => {
    let Q = z51.getSSOTokenFilepath(A);
    let Z = JSON.stringify(B, null, 2);
    return EU4(Q, Z);
  }, "writeSSOTokenToFile");
  var g62 = new Date(0);
  var c62 = $T((A = {}) => async ({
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
    let Z = await z51.parseKnownFiles(Q);
    let G = z51.getProfileName({
      profile: Q.profile ?? B?.profile
    });
    let Y = Z[G];
    if (!Y) {
      throw new Pz.TokenProviderError(`Profile '${G}' could not be found in shared credentials file.`, false);
    } else if (!Y.sso_session) {
      throw new Pz.TokenProviderError(`Profile '${G}' is missing required property 'sso_session'.`);
    }
    let I = Y.sso_session;
    let J = (await z51.loadSsoSessionData(Q))[I];
    if (!J) {
      throw new Pz.TokenProviderError(`Sso session '${I}' could not be found in shared credentials file.`, false);
    }
    for (let D of ["sso_start_url", "sso_region"]) {
      if (!J[D]) {
        throw new Pz.TokenProviderError(`Sso session '${I}' is missing required property '${D}'.`, false);
      }
    }
    let {
      sso_start_url: X,
      sso_region: F
    } = J;
    let V;
    try {
      V = await z51.getSSOTokenFromFile(I);
    } catch (D) {
      throw new Pz.TokenProviderError(`The SSO session token associated with profile=${G} was not found or is invalid. ${I50}`, false);
    }
    Pg("accessToken", V.accessToken);
    Pg("expiresAt", V.expiresAt);
    let {
      accessToken: K,
      expiresAt: H
    } = V;
    let z = {
      token: K,
      expiration: new Date(H)
    };
    if (z.expiration.getTime() - Date.now() > zU4) {
      return z;
    }
    if (Date.now() - g62.getTime() < 30000) {
      h62(z);
      return z;
    }
    Pg("clientId", V.clientId, true);
    Pg("clientSecret", V.clientSecret, true);
    Pg("refreshToken", V.refreshToken, true);
    try {
      g62.setTime(Date.now());
      let D = await CU4(V, F, Q);
      Pg("accessToken", D.accessToken);
      Pg("expiresIn", D.expiresIn);
      let C = new Date(Date.now() + D.expiresIn * 1000);
      try {
        await $U4(I, {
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
      h62(z);
      return z;
    }
  }, "fromSso");
  var wU4 = $T(({
    token: A,
    logger: B
  }) => async () => {
    B?.debug("@aws-sdk/token-providers - fromStatic");
    if (!A || !A.token) {
      throw new Pz.TokenProviderError("Please pass a valid token to fromStatic", false);
    }
    return A;
  }, "fromStatic");
  var qU4 = $T((A = {}) => Pz.memoize(Pz.chain(c62(A), async () => {
    throw new Pz.TokenProviderError("Could not load token from any providers", false);
  }), B => B.expiration !== undefined && B.expiration.getTime() - Date.now() < 300000, B => B.expiration !== undefined), "nodeProvider");
}