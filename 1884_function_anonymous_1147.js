(XL8, sQ2) => {
  var {
    defineProperty: eq1,
    getOwnPropertyDescriptor: SH4,
    getOwnPropertyNames: jH4
  } = Object;
  var yH4 = Object.prototype.hasOwnProperty;
  var kH4 = (A, B) => eq1(A, "name", {
    value: B,
    configurable: true
  });
  var _H4 = (A, B) => {
    for (var Q in B) {
      eq1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var xH4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of jH4(B)) {
        if (!yH4.call(A, G) && G !== Q) {
          eq1(A, G, {
            get: () => B[G],
            enumerable: !(Z = SH4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var vH4 = A => xH4(eq1({}, "__esModule", {
    value: true
  }), A);
  var dQ2 = {};
  _H4(dQ2, {
    ENV_ACCOUNT_ID: () => aQ2,
    ENV_CREDENTIAL_SCOPE: () => nQ2,
    ENV_EXPIRATION: () => iQ2,
    ENV_KEY: () => cQ2,
    ENV_SECRET: () => lQ2,
    ENV_SESSION: () => pQ2,
    fromEnv: () => hH4
  });
  sQ2.exports = vH4(dQ2);
  var bH4 = pC();
  var fH4 = nB();
  var cQ2 = "AWS_ACCESS_KEY_ID";
  var lQ2 = "AWS_SECRET_ACCESS_KEY";
  var pQ2 = "AWS_SESSION_TOKEN";
  var iQ2 = "AWS_CREDENTIAL_EXPIRATION";
  var nQ2 = "AWS_CREDENTIAL_SCOPE";
  var aQ2 = "AWS_ACCOUNT_ID";
  var hH4 = kH4(A => async () => {
    A?.logger?.debug("@aws-sdk/credential-provider-env - fromEnv");
    let B = process.env[cQ2];
    let Q = process.env[lQ2];
    let Z = process.env[pQ2];
    let G = process.env[iQ2];
    let Y = process.env[nQ2];
    let I = process.env[aQ2];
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
      bH4.setCredentialFeature(W, "CREDENTIALS_ENV_VARS", "g");
      return W;
    }
    throw new fH4.CredentialsProviderError("Unable to find environment variable credentials.", {
      logger: A?.logger
    });
  }, "fromEnv");
}