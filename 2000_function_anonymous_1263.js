(AT8, yH2) => {
  var {
    defineProperty: kL1,
    getOwnPropertyDescriptor: ov4,
    getOwnPropertyNames: qH2
  } = Object;
  var tv4 = Object.prototype.hasOwnProperty;
  var vz = (A, B) => kL1(A, "name", {
    value: B,
    configurable: true
  });
  var ev4 = (A, B) => function Q() {
    if (A) {
      B = A[qH2(A)[0]](A = 0);
    }
    return B;
  };
  var NH2 = (A, B) => {
    for (var Q in B) {
      kL1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Ab4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of qH2(B)) {
        if (!tv4.call(A, G) && G !== Q) {
          kL1(A, G, {
            get: () => B[G],
            enumerable: !(Z = ov4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Bb4 = A => Ab4(kL1({}, "__esModule", {
    value: true
  }), A);
  var VZ0 = {};
  NH2(VZ0, {
    CognitoIdentityClient: () => yL1.CognitoIdentityClient,
    GetCredentialsForIdentityCommand: () => yL1.GetCredentialsForIdentityCommand,
    GetIdCommand: () => yL1.GetIdCommand
  });
  var yL1;
  var LH2 = ev4({
    "src/loadCognitoIdentity.ts"() {
      yL1 = wH2();
    }
  });
  var MH2 = {};
  NH2(MH2, {
    fromCognitoIdentity: () => HZ0,
    fromCognitoIdentityPool: () => SH2
  });
  yH2.exports = Bb4(MH2);
  var _L1 = nB();
  function KZ0(A) {
    return Promise.all(Object.keys(A).reduce((B, Q) => {
      let Z = A[Q];
      if (typeof Z === "string") {
        B.push([Q, Z]);
      } else {
        B.push(Z().then(G => [Q, G]));
      }
      return B;
    }, [])).then(B => B.reduce((Q, [Z, G]) => {
      Q[Z] = G;
      return Q;
    }, {}));
  }
  vz(KZ0, "resolveLogins");
  function HZ0(A) {
    return async B => {
      A.logger?.debug("@aws-sdk/credential-provider-cognito-identity - fromCognitoIdentity");
      let {
        GetCredentialsForIdentityCommand: Q,
        CognitoIdentityClient: Z
      } = await Promise.resolve().then(() => {
        LH2();
        return VZ0;
      });
      let G = vz(X => A.clientConfig?.[X] ?? A.parentClientConfig?.[X] ?? B?.callerClientConfig?.[X], "fromConfigs");
      let {
        Credentials: {
          AccessKeyId: Y = OH2(A.logger),
          Expiration: I,
          SecretKey: W = TH2(A.logger),
          SessionToken: J
        } = RH2(A.logger)
      } = await (A.client ?? new Z(Object.assign({}, A.clientConfig ?? {}, {
        region: G("region"),
        profile: G("profile")
      }))).send(new Q({
        CustomRoleArn: A.customRoleArn,
        IdentityId: A.identityId,
        Logins: A.logins ? await KZ0(A.logins) : undefined
      }));
      return {
        identityId: A.identityId,
        accessKeyId: Y,
        secretAccessKey: W,
        sessionToken: J,
        expiration: I
      };
    };
  }
  vz(HZ0, "fromCognitoIdentity");
  function OH2(A) {
    throw new _L1.CredentialsProviderError("Response from Amazon Cognito contained no access key ID", {
      logger: A
    });
  }
  vz(OH2, "throwOnMissingAccessKeyId");
  function RH2(A) {
    throw new _L1.CredentialsProviderError("Response from Amazon Cognito contained no credentials", {
      logger: A
    });
  }
  vz(RH2, "throwOnMissingCredentials");
  function TH2(A) {
    throw new _L1.CredentialsProviderError("Response from Amazon Cognito contained no secret key", {
      logger: A
    });
  }
  vz(TH2, "throwOnMissingSecretKey");
  var FZ0 = "IdentityIds";
  var Qb4 = class {
    constructor(A = "aws:cognito-identity-ids") {
      this.dbName = A;
    }
    static {
      vz(this, "IndexedDbStorage");
    }
    getItem(A) {
      return this.withObjectStore("readonly", B => {
        let Q = B.get(A);
        return new Promise(Z => {
          Q.onerror = () => Z(null);
          Q.onsuccess = () => Z(Q.result ? Q.result.value : null);
        });
      }).catch(() => null);
    }
    removeItem(A) {
      return this.withObjectStore("readwrite", B => {
        let Q = B.delete(A);
        return new Promise((Z, G) => {
          Q.onerror = () => G(Q.error);
          Q.onsuccess = () => Z();
        });
      });
    }
    setItem(A, B) {
      return this.withObjectStore("readwrite", Q => {
        let Z = Q.put({
          id: A,
          value: B
        });
        return new Promise((G, Y) => {
          Z.onerror = () => Y(Z.error);
          Z.onsuccess = () => G();
        });
      });
    }
    getDb() {
      let A = self.indexedDB.open(this.dbName, 1);
      return new Promise((B, Q) => {
        A.onsuccess = () => {
          B(A.result);
        };
        A.onerror = () => {
          Q(A.error);
        };
        A.onblocked = () => {
          Q(new Error("Unable to access DB"));
        };
        A.onupgradeneeded = () => {
          let Z = A.result;
          Z.onerror = () => {
            Q(new Error("Failed to create object store"));
          };
          Z.createObjectStore(FZ0, {
            keyPath: "id"
          });
        };
      });
    }
    withObjectStore(A, B) {
      return this.getDb().then(Q => {
        let Z = Q.transaction(FZ0, A);
        Z.oncomplete = () => Q.close();
        return new Promise((G, Y) => {
          Z.onerror = () => Y(Z.error);
          G(B(Z.objectStore(FZ0)));
        }).catch(G => {
          Q.close();
          throw G;
        });
      });
    }
  };
  var Zb4 = class {
    constructor(A = {}) {
      this.store = A;
    }
    static {
      vz(this, "InMemoryStorage");
    }
    getItem(A) {
      if (A in this.store) {
        return this.store[A];
      }
      return null;
    }
    removeItem(A) {
      delete this.store[A];
    }
    setItem(A, B) {
      this.store[A] = B;
    }
  };
  var Gb4 = new Zb4();
  function PH2() {
    if (typeof self === "object" && self.indexedDB) {
      return new Qb4();
    }
    if (typeof window === "object" && window.localStorage) {
      return window.localStorage;
    }
    return Gb4;
  }
  vz(PH2, "localStorage");
  function SH2({
    accountId: A,
    cache: B = PH2(),
    client: Q,
    clientConfig: Z,
    customRoleArn: G,
    identityPoolId: Y,
    logins: I,
    userIdentifier: W = !I || Object.keys(I).length === 0 ? "ANONYMOUS" : undefined,
    logger: J,
    parentClientConfig: X
  }) {
    J?.debug("@aws-sdk/credential-provider-cognito-identity - fromCognitoIdentity");
    let F = W ? `aws:cognito-identity-credentials:${Y}:${W}` : undefined;
    let V = vz(async K => {
      let {
        GetIdCommand: H,
        CognitoIdentityClient: z
      } = await Promise.resolve().then(() => {
        LH2();
        return VZ0;
      });
      let D = vz(L => Z?.[L] ?? X?.[L] ?? K?.callerClientConfig?.[L], "fromConfigs");
      let C = Q ?? new z(Object.assign({}, Z ?? {}, {
        region: D("region"),
        profile: D("profile")
      }));
      let w = F && (await B.getItem(F));
      if (!w) {
        let {
          IdentityId: L = jH2(J)
        } = await C.send(new H({
          AccountId: A,
          IdentityPoolId: Y,
          Logins: I ? await KZ0(I) : undefined
        }));
        w = L;
        if (F) {
          Promise.resolve(B.setItem(F, w)).catch(() => {});
        }
      }
      V = HZ0({
        client: C,
        customRoleArn: G,
        logins: I,
        identityId: w
      });
      return V(K);
    }, "provider");
    return K => V(K).catch(async H => {
      if (F) {
        Promise.resolve(B.removeItem(F)).catch(() => {});
      }
      throw H;
    });
  }
  vz(SH2, "fromCognitoIdentityPool");
  function jH2(A) {
    throw new _L1.CredentialsProviderError("Response from Amazon Cognito contained no identity ID", {
      logger: A
    });
  }
  vz(jH2, "throwOnMissingId");
}