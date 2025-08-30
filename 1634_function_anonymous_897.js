(_H8, EMA) => {
  var {
    defineProperty: IU1,
    getOwnPropertyDescriptor: rR9,
    getOwnPropertyNames: oR9
  } = Object;
  var tR9 = Object.prototype.hasOwnProperty;
  var eR9 = (A, B) => IU1(A, "name", {
    value: B,
    configurable: true
  });
  var AT9 = (A, B) => {
    for (var Q in B) {
      IU1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var BT9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of oR9(B)) {
        if (!tR9.call(A, G) && G !== Q) {
          IU1(A, G, {
            get: () => B[G],
            enumerable: !(Z = rR9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var QT9 = A => BT9(IU1({}, "__esModule", {
    value: true
  }), A);
  var VMA = {};
  AT9(VMA, {
    ENV_ACCOUNT_ID: () => UMA,
    ENV_CREDENTIAL_SCOPE: () => CMA,
    ENV_EXPIRATION: () => DMA,
    ENV_KEY: () => KMA,
    ENV_SECRET: () => HMA,
    ENV_SESSION: () => zMA,
    fromEnv: () => YT9
  });
  EMA.exports = QT9(VMA);
  var ZT9 = k$();
  var GT9 = nB();
  var KMA = "AWS_ACCESS_KEY_ID";
  var HMA = "AWS_SECRET_ACCESS_KEY";
  var zMA = "AWS_SESSION_TOKEN";
  var DMA = "AWS_CREDENTIAL_EXPIRATION";
  var CMA = "AWS_CREDENTIAL_SCOPE";
  var UMA = "AWS_ACCOUNT_ID";
  var YT9 = eR9(A => async () => {
    A?.logger?.debug("@aws-sdk/credential-provider-env - fromEnv");
    let B = process.env[KMA];
    let Q = process.env[HMA];
    let Z = process.env[zMA];
    let G = process.env[DMA];
    let Y = process.env[CMA];
    let I = process.env[UMA];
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
      ZT9.setCredentialFeature(W, "CREDENTIALS_ENV_VARS", "g");
      return W;
    }
    throw new GT9.CredentialsProviderError("Unable to find environment variable credentials.", {
      logger: A?.logger
    });
  }, "fromEnv");
}