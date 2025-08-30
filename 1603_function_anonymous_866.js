(cK8, pqA) => {
  var {
    defineProperty: iC1,
    getOwnPropertyDescriptor: bN9,
    getOwnPropertyNames: fN9
  } = Object;
  var hN9 = Object.prototype.hasOwnProperty;
  var Un = (A, B) => iC1(A, "name", {
    value: B,
    configurable: true
  });
  var gN9 = (A, B) => {
    for (var Q in B) {
      iC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var uN9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of fN9(B)) {
        if (!hN9.call(A, G) && G !== Q) {
          iC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = bN9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var mN9 = A => uN9(iC1({}, "__esModule", {
    value: true
  }), A);
  var lqA = {};
  gN9(lqA, {
    loadConfig: () => iN9
  });
  pqA.exports = mN9(lqA);
  var f91 = nB();
  function ye1(A) {
    try {
      let B = new Set(Array.from(A.match(/([A-Z_]){3,}/g) ?? []));
      B.delete("CONFIG");
      B.delete("CONFIG_PREFIX_SEPARATOR");
      B.delete("ENV");
      return [...B].join(", ");
    } catch (B) {
      return A;
    }
  }
  Un(ye1, "getSelectorName");
  var dN9 = Un((A, B) => async () => {
    try {
      let Q = A(process.env, B);
      if (Q === undefined) {
        throw new Error();
      }
      return Q;
    } catch (Q) {
      throw new f91.CredentialsProviderError(Q.message || `Not found in ENV: ${ye1(A.toString())}`, {
        logger: B?.logger
      });
    }
  }, "fromEnv");
  var cqA = W7();
  var cN9 = Un((A, {
    preferredFile: B = "config",
    ...Q
  } = {}) => async () => {
    let Z = cqA.getProfileName(Q);
    let {
      configFile: G,
      credentialsFile: Y
    } = await cqA.loadSharedConfigFiles(Q);
    let I = Y[Z] || {};
    let W = G[Z] || {};
    let J = B === "config" ? {
      ...I,
      ...W
    } : {
      ...W,
      ...I
    };
    try {
      let F = A(J, B === "config" ? G : Y);
      if (F === undefined) {
        throw new Error();
      }
      return F;
    } catch (X) {
      throw new f91.CredentialsProviderError(X.message || `Not found in config files w/ profile [${Z}]: ${ye1(A.toString())}`, {
        logger: Q.logger
      });
    }
  }, "fromSharedConfigFiles");
  var lN9 = Un(A => typeof A === "function", "isFunction");
  var pN9 = Un(A => lN9(A) ? async () => await A() : f91.fromStatic(A), "fromStatic");
  var iN9 = Un(({
    environmentVariableSelector: A,
    configFileSelector: B,
    default: Q
  }, Z = {}) => {
    let {
      signingName: G,
      logger: Y
    } = Z;
    let I = {
      signingName: G,
      logger: Y
    };
    return f91.memoize(f91.chain(dN9(A, I), cN9(B, Z), pN9(Q)));
  }, "loadConfig");
}