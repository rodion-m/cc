(Dz8, gTA) => {
  var {
    create: cy9,
    defineProperty: r91,
    getOwnPropertyDescriptor: ly9,
    getOwnPropertyNames: py9,
    getPrototypeOf: iy9
  } = Object;
  var ny9 = Object.prototype.hasOwnProperty;
  var dR = (A, B) => r91(A, "name", {
    value: B,
    configurable: true
  });
  var ay9 = (A, B) => {
    for (var Q in B) {
      r91(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var vTA = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of py9(B)) {
        if (!ny9.call(A, G) && G !== Q) {
          r91(A, G, {
            get: () => B[G],
            enumerable: !(Z = ly9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var bTA = (A, B, Q) => {
    Q = A != null ? cy9(iy9(A)) : {};
    return vTA(B || !A || !A.__esModule ? r91(Q, "default", {
      value: A,
      enumerable: true
    }) : Q, A);
  };
  var sy9 = A => vTA(r91({}, "__esModule", {
    value: true
  }), A);
  var fTA = {};
  ay9(fTA, {
    fromEnvSigningName: () => ty9,
    fromSso: () => hTA,
    fromStatic: () => Yk9,
    nodeProvider: () => Ik9
  });
  gTA.exports = sy9(fTA);
  var ry9 = k$();
  var oy9 = rt1();
  var zz = nB();
  var ty9 = dR(({
    logger: A,
    signingName: B
  } = {}) => async () => {
    A?.debug?.("@aws-sdk/token-providers - fromEnvSigningName");
    if (!B) {
      throw new zz.TokenProviderError("Please pass 'signingName' to compute environment variable key", {
        logger: A
      });
    }
    let Q = oy9.getBearerTokenEnvKey(B);
    if (!(Q in process.env)) {
      throw new zz.TokenProviderError(`Token not present in '${Q}' environment variable`, {
        logger: A
      });
    }
    let Z = {
      token: process.env[Q]
    };
    ry9.setTokenFeature(Z, "BEARER_SERVICE_ENV_VARS", "3");
    return Z;
  }, "fromEnvSigningName");
  var ey9 = 300000;
  var x10 = "To refresh this SSO session run 'aws sso login' with the corresponding profile.";
  var Ak9 = dR(async (A, B = {}) => {
    let {
      SSOOIDCClient: Q
    } = await Promise.resolve().then(() => bTA(_10()));
    return new Q(Object.assign({}, B.clientConfig ?? {}, {
      region: A ?? B.clientConfig?.region,
      logger: B.clientConfig?.logger ?? B.parentClientConfig?.logger
    }));
  }, "getSsoOidcClient");
  var Bk9 = dR(async (A, B, Q = {}) => {
    let {
      CreateTokenCommand: Z
    } = await Promise.resolve().then(() => bTA(_10()));
    return (await Ak9(B, Q)).send(new Z({
      clientId: A.clientId,
      clientSecret: A.clientSecret,
      refreshToken: A.refreshToken,
      grantType: "refresh_token"
    }));
  }, "getNewSsoOidcToken");
  var _TA = dR(A => {
    if (A.expiration && A.expiration.getTime() < Date.now()) {
      throw new zz.TokenProviderError(`Token is expired. ${x10}`, false);
    }
  }, "validateTokenExpiry");
  var hh = dR((A, B, Q = false) => {
    if (typeof B === "undefined") {
      throw new zz.TokenProviderError(`Value not present for '${A}' in SSO Token${Q ? ". Cannot refresh" : ""}. ${x10}`, false);
    }
  }, "validateTokenKey");
  var s91 = W7();
  var Qk9 = X1("fs");
  var {
    writeFile: Zk9
  } = Qk9.promises;
  var Gk9 = dR((A, B) => {
    let Q = s91.getSSOTokenFilepath(A);
    let Z = JSON.stringify(B, null, 2);
    return Zk9(Q, Z);
  }, "writeSSOTokenToFile");
  var xTA = new Date(0);
  var hTA = dR((A = {}) => async ({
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
    let Z = await s91.parseKnownFiles(Q);
    let G = s91.getProfileName({
      profile: Q.profile ?? B?.profile
    });
    let Y = Z[G];
    if (!Y) {
      throw new zz.TokenProviderError(`Profile '${G}' could not be found in shared credentials file.`, false);
    } else if (!Y.sso_session) {
      throw new zz.TokenProviderError(`Profile '${G}' is missing required property 'sso_session'.`);
    }
    let I = Y.sso_session;
    let J = (await s91.loadSsoSessionData(Q))[I];
    if (!J) {
      throw new zz.TokenProviderError(`Sso session '${I}' could not be found in shared credentials file.`, false);
    }
    for (let D of ["sso_start_url", "sso_region"]) {
      if (!J[D]) {
        throw new zz.TokenProviderError(`Sso session '${I}' is missing required property '${D}'.`, false);
      }
    }
    let {
      sso_start_url: X,
      sso_region: F
    } = J;
    let V;
    try {
      V = await s91.getSSOTokenFromFile(I);
    } catch (D) {
      throw new zz.TokenProviderError(`The SSO session token associated with profile=${G} was not found or is invalid. ${x10}`, false);
    }
    hh("accessToken", V.accessToken);
    hh("expiresAt", V.expiresAt);
    let {
      accessToken: K,
      expiresAt: H
    } = V;
    let z = {
      token: K,
      expiration: new Date(H)
    };
    if (z.expiration.getTime() - Date.now() > ey9) {
      return z;
    }
    if (Date.now() - xTA.getTime() < 30000) {
      _TA(z);
      return z;
    }
    hh("clientId", V.clientId, true);
    hh("clientSecret", V.clientSecret, true);
    hh("refreshToken", V.refreshToken, true);
    try {
      xTA.setTime(Date.now());
      let D = await Bk9(V, F, Q);
      hh("accessToken", D.accessToken);
      hh("expiresIn", D.expiresIn);
      let C = new Date(Date.now() + D.expiresIn * 1000);
      try {
        await Gk9(I, {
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
      _TA(z);
      return z;
    }
  }, "fromSso");
  var Yk9 = dR(({
    token: A,
    logger: B
  }) => async () => {
    B?.debug("@aws-sdk/token-providers - fromStatic");
    if (!A || !A.token) {
      throw new zz.TokenProviderError("Please pass a valid token to fromStatic", false);
    }
    return A;
  }, "fromStatic");
  var Ik9 = dR((A = {}) => zz.memoize(zz.chain(hTA(A), async () => {
    throw new zz.TokenProviderError("Could not load token from any providers", false);
  }), B => B.expiration !== undefined && B.expiration.getTime() - Date.now() < 300000, B => B.expiration !== undefined), "nodeProvider");
}