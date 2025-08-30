(dK8, b91) => {
  var {
    defineProperty: pC1,
    getOwnPropertyDescriptor: DN9,
    getOwnPropertyNames: CN9
  } = Object;
  var UN9 = Object.prototype.hasOwnProperty;
  var UC = (A, B) => pC1(A, "name", {
    value: B,
    configurable: true
  });
  var EN9 = (A, B) => {
    for (var Q in B) {
      pC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Pe1 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of CN9(B)) {
        if (!UN9.call(A, G) && G !== Q) {
          pC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = DN9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var je1 = (A, B, Q) => {
    Pe1(A, B, "default");
    return Q && Pe1(Q, B, "default");
  };
  var $N9 = A => Pe1(pC1({}, "__esModule", {
    value: true
  }), A);
  var v91 = {};
  EN9(v91, {
    CONFIG_PREFIX_SEPARATOR: () => xh,
    DEFAULT_PROFILE: () => uqA,
    ENV_PROFILE: () => gqA,
    getProfileName: () => wN9,
    loadSharedConfigFiles: () => dqA,
    loadSsoSessionData: () => _N9,
    parseKnownFiles: () => vN9
  });
  b91.exports = $N9(v91);
  je1(v91, Cn(), b91.exports);
  var gqA = "AWS_PROFILE";
  var uqA = "default";
  var wN9 = UC(A => A.profile || process.env[gqA] || uqA, "getProfileName");
  je1(v91, Oe1(), b91.exports);
  je1(v91, MqA(), b91.exports);
  var cC1 = xqA();
  var qN9 = UC(A => Object.entries(A).filter(([B]) => {
    let Q = B.indexOf(xh);
    if (Q === -1) {
      return false;
    }
    return Object.values(cC1.IniSectionType).includes(B.substring(0, Q));
  }).reduce((B, [Q, Z]) => {
    let G = Q.indexOf(xh);
    let Y = Q.substring(0, G) === cC1.IniSectionType.PROFILE ? Q.substring(G + 1) : Q;
    B[Y] = Z;
    return B;
  }, {
    ...(A.default && {
      default: A.default
    })
  }), "getConfigData");
  var lC1 = X1("path");
  var NN9 = Cn();
  var LN9 = "AWS_CONFIG_FILE";
  var mqA = UC(() => process.env[LN9] || lC1.join(NN9.getHomeDir(), ".aws", "config"), "getConfigFilepath");
  var MN9 = Cn();
  var ON9 = "AWS_SHARED_CREDENTIALS_FILE";
  var RN9 = UC(() => process.env[ON9] || lC1.join(MN9.getHomeDir(), ".aws", "credentials"), "getCredentialsFilepath");
  var TN9 = Cn();
  var PN9 = /^([\w-]+)\s(["'])?([\w-@\+\.%:/]+)\2$/;
  var SN9 = ["__proto__", "profile __proto__"];
  var Se1 = UC(A => {
    let B = {};
    let Q;
    let Z;
    for (let G of A.split(/\r?\n/)) {
      let Y = G.split(/(^|\s)[;#]/)[0].trim();
      if (Y[0] === "[" && Y[Y.length - 1] === "]") {
        Q = undefined;
        Z = undefined;
        let W = Y.substring(1, Y.length - 1);
        let J = PN9.exec(W);
        if (J) {
          let [, X,, F] = J;
          if (Object.values(cC1.IniSectionType).includes(X)) {
            Q = [X, F].join(xh);
          }
        } else {
          Q = W;
        }
        if (SN9.includes(W)) {
          throw new Error(`Found invalid profile name "${W}"`);
        }
      } else if (Q) {
        let W = Y.indexOf("=");
        if (![0, -1].includes(W)) {
          let [J, X] = [Y.substring(0, W).trim(), Y.substring(W + 1).trim()];
          if (X === "") {
            Z = J;
          } else {
            if (Z && G.trimStart() === G) {
              Z = undefined;
            }
            B[Q] = B[Q] || {};
            let F = Z ? [Z, J].join(xh) : J;
            B[Q][F] = X;
          }
        }
      }
    }
    return B;
  }, "parseIni");
  var fqA = Te1();
  var hqA = UC(() => ({}), "swallowError");
  var xh = ".";
  var dqA = UC(async (A = {}) => {
    let {
      filepath: B = RN9(),
      configFilepath: Q = mqA()
    } = A;
    let Z = TN9.getHomeDir();
    let G = "~/";
    let Y = B;
    if (B.startsWith("~/")) {
      Y = lC1.join(Z, B.slice(2));
    }
    let I = Q;
    if (Q.startsWith("~/")) {
      I = lC1.join(Z, Q.slice(2));
    }
    let W = await Promise.all([fqA.slurpFile(I, {
      ignoreCache: A.ignoreCache
    }).then(Se1).then(qN9).catch(hqA), fqA.slurpFile(Y, {
      ignoreCache: A.ignoreCache
    }).then(Se1).catch(hqA)]);
    return {
      configFile: W[0],
      credentialsFile: W[1]
    };
  }, "loadSharedConfigFiles");
  var jN9 = UC(A => Object.entries(A).filter(([B]) => B.startsWith(cC1.IniSectionType.SSO_SESSION + xh)).reduce((B, [Q, Z]) => ({
    ...B,
    [Q.substring(Q.indexOf(xh) + 1)]: Z
  }), {}), "getSsoSessionData");
  var yN9 = Te1();
  var kN9 = UC(() => ({}), "swallowError");
  var _N9 = UC(async (A = {}) => yN9.slurpFile(A.configFilepath ?? mqA()).then(Se1).then(jN9).catch(kN9), "loadSsoSessionData");
  var xN9 = UC((...A) => {
    let B = {};
    for (let Q of A) {
      for (let [Z, G] of Object.entries(Q)) {
        if (B[Z] !== undefined) {
          Object.assign(B[Z], G);
        } else {
          B[Z] = G;
        }
      }
    }
    return B;
  }, "mergeConfigFiles");
  var vN9 = UC(async A => {
    let B = await dqA(A);
    return xN9(B.configFile, B.credentialsFile);
  }, "parseKnownFiles");
}