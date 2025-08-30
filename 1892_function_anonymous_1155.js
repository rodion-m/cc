(UL8, E92) => {
  var {
    defineProperty: QN1,
    getOwnPropertyDescriptor: wz4,
    getOwnPropertyNames: qz4
  } = Object;
  var Nz4 = Object.prototype.hasOwnProperty;
  var BN1 = (A, B) => QN1(A, "name", {
    value: B,
    configurable: true
  });
  var Lz4 = (A, B) => {
    for (var Q in B) {
      QN1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Mz4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of qz4(B)) {
        if (!Nz4.call(A, G) && G !== Q) {
          QN1(A, G, {
            get: () => B[G],
            enumerable: !(Z = wz4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Oz4 = A => Mz4(QN1({}, "__esModule", {
    value: true
  }), A);
  var H92 = {};
  Lz4(H92, {
    NODE_APP_ID_CONFIG_OPTIONS: () => jz4,
    UA_APP_ID_ENV_NAME: () => C92,
    UA_APP_ID_INI_NAME: () => U92,
    createDefaultUserAgentProvider: () => D92,
    crtAvailability: () => z92,
    defaultUserAgent: () => Tz4
  });
  E92.exports = Oz4(H92);
  var K92 = X1("os");
  var p60 = X1("process");
  var z92 = {
    isCrtAvailable: false
  };
  var Rz4 = BN1(() => {
    if (z92.isCrtAvailable) {
      return ["md/crt-avail"];
    }
    return null;
  }, "isCrtAvailable");
  var D92 = BN1(({
    serviceId: A,
    clientVersion: B
  }) => {
    return async Q => {
      let Z = [["aws-sdk-js", B], ["ua", "2.1"], [`os/${K92.platform()}`, K92.release()], ["lang/js"], ["md/nodejs", `${p60.versions.node}`]];
      let G = Rz4();
      if (G) {
        Z.push(G);
      }
      if (A) {
        Z.push([`api/${A}`, B]);
      }
      if (p60.env.AWS_EXECUTION_ENV) {
        Z.push([`exec-env/${p60.env.AWS_EXECUTION_ENV}`]);
      }
      let Y = await Q?.userAgentAppId?.();
      if (Y) {
        return [...Z, [`app/${Y}`]];
      } else {
        return [...Z];
      }
    };
  }, "createDefaultUserAgentProvider");
  var Tz4 = D92;
  var Pz4 = vs();
  var C92 = "AWS_SDK_UA_APP_ID";
  var U92 = "sdk_ua_app_id";
  var Sz4 = "sdk-ua-app-id";
  var jz4 = {
    environmentVariableSelector: BN1(A => A[C92], "environmentVariableSelector"),
    configFileSelector: BN1(A => A[U92] ?? A[Sz4], "configFileSelector"),
    default: Pz4.DEFAULT_UA_APP_ID
  };
}