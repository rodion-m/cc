(OO8, kI2) => {
  var {
    defineProperty: YL1,
    getOwnPropertyDescriptor: QT4,
    getOwnPropertyNames: ZT4
  } = Object;
  var GT4 = Object.prototype.hasOwnProperty;
  var YT4 = (A, B) => YL1(A, "name", {
    value: B,
    configurable: true
  });
  var IT4 = (A, B) => {
    for (var Q in B) {
      YL1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var WT4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of ZT4(B)) {
        if (!GT4.call(A, G) && G !== Q) {
          YL1(A, G, {
            get: () => B[G],
            enumerable: !(Z = QT4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var JT4 = A => WT4(YL1({}, "__esModule", {
    value: true
  }), A);
  var OI2 = {};
  IT4(OI2, {
    ENV_ACCOUNT_ID: () => yI2,
    ENV_CREDENTIAL_SCOPE: () => jI2,
    ENV_EXPIRATION: () => SI2,
    ENV_KEY: () => RI2,
    ENV_SECRET: () => TI2,
    ENV_SESSION: () => PI2,
    fromEnv: () => VT4
  });
  kI2.exports = JT4(OI2);
  var XT4 = Aw();
  var FT4 = nB();
  var RI2 = "AWS_ACCESS_KEY_ID";
  var TI2 = "AWS_SECRET_ACCESS_KEY";
  var PI2 = "AWS_SESSION_TOKEN";
  var SI2 = "AWS_CREDENTIAL_EXPIRATION";
  var jI2 = "AWS_CREDENTIAL_SCOPE";
  var yI2 = "AWS_ACCOUNT_ID";
  var VT4 = YT4(A => async () => {
    A?.logger?.debug("@aws-sdk/credential-provider-env - fromEnv");
    let B = process.env[RI2];
    let Q = process.env[TI2];
    let Z = process.env[PI2];
    let G = process.env[SI2];
    let Y = process.env[jI2];
    let I = process.env[yI2];
    if (B && Q) {
      let W = {
        accessKeyId: B,
        secretAccessKey: Q,
        ...(Z && {
          sessionToken: Z
        }),
        ...(G && {
          expiration: new Date(G)
        }),
        ...(Y && {
          credentialScope: Y
        }),
        ...(I && {
          accountId: I
        })
      };
      XT4.setCredentialFeature(W, "CREDENTIALS_ENV_VARS", "g");
      return W;
    }
    throw new FT4.CredentialsProviderError("Unable to find environment variable credentials.", {
      logger: A?.logger
    });
  }, "fromEnv");
}