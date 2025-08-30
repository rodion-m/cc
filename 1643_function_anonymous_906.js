(dH8, AOA) => {
  var {
    defineProperty: KU1,
    getOwnPropertyDescriptor: NP9,
    getOwnPropertyNames: LP9
  } = Object;
  var MP9 = Object.prototype.hasOwnProperty;
  var VU1 = (A, B) => KU1(A, "name", {
    value: B,
    configurable: true
  });
  var OP9 = (A, B) => {
    for (var Q in B) {
      KU1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var RP9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of LP9(B)) {
        if (!MP9.call(A, G) && G !== Q) {
          KU1(A, G, {
            get: () => B[G],
            enumerable: !(Z = NP9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var TP9 = A => RP9(KU1({}, "__esModule", {
    value: true
  }), A);
  var sMA = {};
  OP9(sMA, {
    NODE_APP_ID_CONFIG_OPTIONS: () => kP9,
    UA_APP_ID_ENV_NAME: () => tMA,
    UA_APP_ID_INI_NAME: () => eMA,
    createDefaultUserAgentProvider: () => oMA,
    crtAvailability: () => rMA,
    defaultUserAgent: () => SP9
  });
  AOA.exports = TP9(sMA);
  var aMA = X1("os");
  var C10 = X1("process");
  var rMA = {
    isCrtAvailable: false
  };
  var PP9 = VU1(() => {
    if (rMA.isCrtAvailable) {
      return ["md/crt-avail"];
    }
    return null;
  }, "isCrtAvailable");
  var oMA = VU1(({
    serviceId: A,
    clientVersion: B
  }) => {
    return async Q => {
      let Z = [["aws-sdk-js", B], ["ua", "2.1"], [`os/${aMA.platform()}`, aMA.release()], ["lang/js"], ["md/nodejs", `${C10.versions.node}`]];
      let G = PP9();
      if (G) {
        Z.push(G);
      }
      if (A) {
        Z.push([`api/${A}`, B]);
      }
      if (C10.env.AWS_EXECUTION_ENV) {
        Z.push([`exec-env/${C10.env.AWS_EXECUTION_ENV}`]);
      }
      let Y = await Q?.userAgentAppId?.();
      if (Y) {
        return [...Z, [`app/${Y}`]];
      } else {
        return [...Z];
      }
    };
  }, "createDefaultUserAgentProvider");
  var SP9 = oMA;
  var jP9 = Dn();
  var tMA = "AWS_SDK_UA_APP_ID";
  var eMA = "sdk_ua_app_id";
  var yP9 = "sdk-ua-app-id";
  var kP9 = {
    environmentVariableSelector: VU1(A => A[tMA], "environmentVariableSelector"),
    configFileSelector: VU1(A => A[eMA] ?? A[yP9], "configFileSelector"),
    default: jP9.DEFAULT_UA_APP_ID
  };
}