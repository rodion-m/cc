(LT8, xz2) => {
  var {
    defineProperty: mL1,
    getOwnPropertyDescriptor: pf4,
    getOwnPropertyNames: if4
  } = Object;
  var nf4 = Object.prototype.hasOwnProperty;
  var af4 = (A, B) => mL1(A, "name", {
    value: B,
    configurable: true
  });
  var sf4 = (A, B) => {
    for (var Q in B) {
      mL1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var rf4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of if4(B)) {
        if (!nf4.call(A, G) && G !== Q) {
          mL1(A, G, {
            get: () => B[G],
            enumerable: !(Z = pf4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var of4 = A => rf4(mL1({}, "__esModule", {
    value: true
  }), A);
  var Tz2 = {};
  sf4(Tz2, {
    ENV_ACCOUNT_ID: () => _z2,
    ENV_CREDENTIAL_SCOPE: () => kz2,
    ENV_EXPIRATION: () => yz2,
    ENV_KEY: () => Pz2,
    ENV_SECRET: () => Sz2,
    ENV_SESSION: () => jz2,
    fromEnv: () => Ah4
  });
  xz2.exports = of4(Tz2);
  var tf4 = FU();
  var ef4 = nB();
  var Pz2 = "AWS_ACCESS_KEY_ID";
  var Sz2 = "AWS_SECRET_ACCESS_KEY";
  var jz2 = "AWS_SESSION_TOKEN";
  var yz2 = "AWS_CREDENTIAL_EXPIRATION";
  var kz2 = "AWS_CREDENTIAL_SCOPE";
  var _z2 = "AWS_ACCOUNT_ID";
  var Ah4 = af4(A => async () => {
    A?.logger?.debug("@aws-sdk/credential-provider-env - fromEnv");
    let B = process.env[Pz2];
    let Q = process.env[Sz2];
    let Z = process.env[jz2];
    let G = process.env[yz2];
    let Y = process.env[kz2];
    let I = process.env[_z2];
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
      tf4.setCredentialFeature(W, "CREDENTIALS_ENV_VARS", "g");
      return W;
    }
    throw new ef4.CredentialsProviderError("Unable to find environment variable credentials.", {
      logger: A?.logger
    });
  }, "fromEnv");
}