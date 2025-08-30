(NN8, r22) => {
  var {
    defineProperty: vq1,
    getOwnPropertyDescriptor: wF4,
    getOwnPropertyNames: qF4
  } = Object;
  var NF4 = Object.prototype.hasOwnProperty;
  var bq1 = (A, B) => vq1(A, "name", {
    value: B,
    configurable: true
  });
  var LF4 = (A, B) => {
    for (var Q in B) {
      vq1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var MF4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of qF4(B)) {
        if (!NF4.call(A, G) && G !== Q) {
          vq1(A, G, {
            get: () => B[G],
            enumerable: !(Z = wF4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var OF4 = A => MF4(vq1({}, "__esModule", {
    value: true
  }), A);
  var i22 = {};
  LF4(i22, {
    emitWarningIfUnsupportedVersion: () => RF4,
    setCredentialFeature: () => n22,
    setFeature: () => a22,
    setTokenFeature: () => s22,
    state: () => B60
  });
  r22.exports = OF4(i22);
  var B60 = {
    warningEmitted: false
  };
  var RF4 = bq1(A => {
    if (A && !B60.warningEmitted && parseInt(A.substring(1, A.indexOf("."))) < 18) {
      B60.warningEmitted = true;
      process.emitWarning(`NodeDeprecationWarning: The AWS SDK for JavaScript (v3) will
no longer support Node.js 16.x on January 6, 2025.

To continue receiving updates to AWS services, bug fixes, and security
updates please upgrade to a supported Node.js LTS version.

More information can be found at: https://a.co/74kJMmI`);
    }
  }, "emitWarningIfUnsupportedVersion");
  function n22(A, B, Q) {
    if (!A.$source) {
      A.$source = {};
    }
    A.$source[B] = Q;
    return A;
  }
  bq1(n22, "setCredentialFeature");
  function a22(A, B, Q) {
    if (!A.__aws_sdk_context) {
      A.__aws_sdk_context = {
        features: {}
      };
    } else if (!A.__aws_sdk_context.features) {
      A.__aws_sdk_context.features = {};
    }
    A.__aws_sdk_context.features[B] = Q;
  }
  bq1(a22, "setFeature");
  function s22(A, B, Q) {
    if (!A.$source) {
      A.$source = {};
    }
    A.$source[B] = Q;
    return A;
  }
  bq1(s22, "setTokenFeature");
}