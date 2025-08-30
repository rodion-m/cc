tg0 => {
  Object.defineProperty(tg0, "__esModule", {
    value: true
  });
  var HYQ = mq();
  var zYQ = rD();
  var DYQ = Y$();
  var CYQ = "baggage";
  var Sc1 = "sentry-";
  var rg0 = /^sentry-/;
  var og0 = 8192;
  function UYQ(A) {
    if (!zYQ.isString(A) && !Array.isArray(A)) {
      return;
    }
    let B = {};
    if (Array.isArray(A)) {
      B = A.reduce((Z, G) => {
        let Y = sg0(G);
        for (let I of Object.keys(Y)) {
          Z[I] = Y[I];
        }
        return Z;
      }, {});
    } else {
      if (!A) {
        return;
      }
      B = sg0(A);
    }
    let Q = Object.entries(B).reduce((Z, [G, Y]) => {
      if (G.match(rg0)) {
        let I = G.slice(Sc1.length);
        Z[I] = Y;
      }
      return Z;
    }, {});
    if (Object.keys(Q).length > 0) {
      return Q;
    } else {
      return;
    }
  }
  function EYQ(A) {
    if (!A) {
      return;
    }
    let B = Object.entries(A).reduce((Q, [Z, G]) => {
      if (G) {
        Q[`${Sc1}${Z}`] = G;
      }
      return Q;
    }, {});
    return $YQ(B);
  }
  function sg0(A) {
    return A.split(",").map(B => B.split("=").map(Q => decodeURIComponent(Q.trim()))).reduce((B, [Q, Z]) => {
      B[Q] = Z;
      return B;
    }, {});
  }
  function $YQ(A) {
    if (Object.keys(A).length === 0) {
      return;
    }
    return Object.entries(A).reduce((B, [Q, Z], G) => {
      let Y = `${encodeURIComponent(Q)}=${encodeURIComponent(Z)}`;
      let I = G === 0 ? Y : `${B},${Y}`;
      if (I.length > og0) {
        if (HYQ.DEBUG_BUILD) {
          DYQ.logger.warn(`Not adding key: ${Q} with val: ${Z} to baggage header due to exceeding baggage size limits.`);
        }
        return B;
      } else {
        return I;
      }
    }, "");
  }
  tg0.BAGGAGE_HEADER_NAME = CYQ;
  tg0.MAX_BAGGAGE_STRING_LENGTH = og0;
  tg0.SENTRY_BAGGAGE_KEY_PREFIX = Sc1;
  tg0.SENTRY_BAGGAGE_KEY_PREFIX_REGEX = rg0;
  tg0.baggageHeaderToDynamicSamplingContext = UYQ;
  tg0.dynamicSamplingContextToSentryBaggageHeader = EYQ;
}