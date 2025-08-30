(PV8, GEA) => {
  var {
    defineProperty: XC1,
    getOwnPropertyDescriptor: dD9,
    getOwnPropertyNames: cD9
  } = Object;
  var lD9 = Object.prototype.hasOwnProperty;
  var FC1 = (A, B) => XC1(A, "name", {
    value: B,
    configurable: true
  });
  var pD9 = (A, B) => {
    for (var Q in B) {
      XC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var iD9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of cD9(B)) {
        if (!lD9.call(A, G) && G !== Q) {
          XC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = dD9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var nD9 = A => iD9(XC1({}, "__esModule", {
    value: true
  }), A);
  var AEA = {};
  pD9(AEA, {
    emitWarningIfUnsupportedVersion: () => aD9,
    setCredentialFeature: () => BEA,
    setFeature: () => QEA,
    setTokenFeature: () => ZEA,
    state: () => bt1
  });
  GEA.exports = nD9(AEA);
  var bt1 = {
    warningEmitted: false
  };
  var aD9 = FC1(A => {
    if (A && !bt1.warningEmitted && parseInt(A.substring(1, A.indexOf("."))) < 18) {
      bt1.warningEmitted = true;
      process.emitWarning(`NodeDeprecationWarning: The AWS SDK for JavaScript (v3) will
no longer support Node.js 16.x on January 6, 2025.

To continue receiving updates to AWS services, bug fixes, and security
updates please upgrade to a supported Node.js LTS version.

More information can be found at: https://a.co/74kJMmI`);
    }
  }, "emitWarningIfUnsupportedVersion");
  function BEA(A, B, Q) {
    if (!A.$source) {
      A.$source = {};
    }
    A.$source[B] = Q;
    return A;
  }
  FC1(BEA, "setCredentialFeature");
  function QEA(A, B, Q) {
    if (!A.__aws_sdk_context) {
      A.__aws_sdk_context = {
        features: {}
      };
    } else if (!A.__aws_sdk_context.features) {
      A.__aws_sdk_context.features = {};
    }
    A.__aws_sdk_context.features[B] = Q;
  }
  FC1(QEA, "setFeature");
  function ZEA(A, B, Q) {
    if (!A.$source) {
      A.$source = {};
    }
    A.$source[B] = Q;
    return A;
  }
  FC1(ZEA, "setTokenFeature");
}