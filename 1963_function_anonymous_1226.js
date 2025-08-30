(_O8, BW2) => {
  var {
    defineProperty: JL1,
    getOwnPropertyDescriptor: nT4,
    getOwnPropertyNames: aT4
  } = Object;
  var sT4 = Object.prototype.hasOwnProperty;
  var WL1 = (A, B) => JL1(A, "name", {
    value: B,
    configurable: true
  });
  var rT4 = (A, B) => {
    for (var Q in B) {
      JL1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var oT4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of aT4(B)) {
        if (!sT4.call(A, G) && G !== Q) {
          JL1(A, G, {
            get: () => B[G],
            enumerable: !(Z = nT4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var tT4 = A => oT4(JL1({}, "__esModule", {
    value: true
  }), A);
  var rI2 = {};
  rT4(rI2, {
    NODE_APP_ID_CONFIG_OPTIONS: () => ZP4,
    UA_APP_ID_ENV_NAME: () => eI2,
    UA_APP_ID_INI_NAME: () => AW2,
    createDefaultUserAgentProvider: () => tI2,
    crtAvailability: () => oI2,
    defaultUserAgent: () => AP4
  });
  BW2.exports = tT4(rI2);
  var sI2 = X1("os");
  var l70 = X1("process");
  var oI2 = {
    isCrtAvailable: false
  };
  var eT4 = WL1(() => {
    if (oI2.isCrtAvailable) {
      return ["md/crt-avail"];
    }
    return null;
  }, "isCrtAvailable");
  var tI2 = WL1(({
    serviceId: A,
    clientVersion: B
  }) => {
    return async Q => {
      let Z = [["aws-sdk-js", B], ["ua", "2.1"], [`os/${sI2.platform()}`, sI2.release()], ["lang/js"], ["md/nodejs", `${l70.versions.node}`]];
      let G = eT4();
      if (G) {
        Z.push(G);
      }
      if (A) {
        Z.push([`api/${A}`, B]);
      }
      if (l70.env.AWS_EXECUTION_ENV) {
        Z.push([`exec-env/${l70.env.AWS_EXECUTION_ENV}`]);
      }
      let Y = await Q?.userAgentAppId?.();
      if (Y) {
        return [...Z, [`app/${Y}`]];
      } else {
        return [...Z];
      }
    };
  }, "createDefaultUserAgentProvider");
  var AP4 = tI2;
  var BP4 = Er();
  var eI2 = "AWS_SDK_UA_APP_ID";
  var AW2 = "sdk_ua_app_id";
  var QP4 = "sdk-ua-app-id";
  var ZP4 = {
    environmentVariableSelector: WL1(A => A[eI2], "environmentVariableSelector"),
    configFileSelector: WL1(A => A[AW2] ?? A[QP4], "configFileSelector"),
    default: BP4.DEFAULT_UA_APP_ID
  };
}