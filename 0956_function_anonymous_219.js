$c0 => {
  Object.defineProperty($c0, "__esModule", {
    value: true
  });
  var $W = EA();
  var wf = pY();
  var Cc0 = JR();
  var SUQ = [/^Script error\.?$/, /^Javascript error: Script error\.? on line 0$/, /^ResizeObserver loop completed with undelivered notifications.$/, /^Cannot redefine property: googletag$/];
  var jUQ = [/^.*\/healthcheck$/, /^.*\/healthy$/, /^.*\/live$/, /^.*\/ready$/, /^.*\/heartbeat$/, /^.*\/health$/, /^.*\/healthz$/];
  var Uc0 = "InboundFilters";
  var yUQ = (A = {}) => {
    return {
      name: Uc0,
      setupOnce() {},
      processEvent(B, Q, Z) {
        let G = Z.getOptions();
        let Y = _UQ(A, G);
        if (xUQ(B, Y)) {
          return null;
        } else {
          return B;
        }
      }
    };
  };
  var Ec0 = Cc0.defineIntegration(yUQ);
  var kUQ = Cc0.convertIntegrationFnToClass(Uc0, Ec0);
  function _UQ(A = {}, B = {}) {
    return {
      allowUrls: [...(A.allowUrls || []), ...(B.allowUrls || [])],
      denyUrls: [...(A.denyUrls || []), ...(B.denyUrls || [])],
      ignoreErrors: [...(A.ignoreErrors || []), ...(B.ignoreErrors || []), ...(A.disableErrorDefaults ? [] : SUQ)],
      ignoreTransactions: [...(A.ignoreTransactions || []), ...(B.ignoreTransactions || []), ...(A.disableTransactionDefaults ? [] : jUQ)],
      ignoreInternal: A.ignoreInternal !== undefined ? A.ignoreInternal : true
    };
  }
  function xUQ(A, B) {
    if (B.ignoreInternal && uUQ(A)) {
      if (wf.DEBUG_BUILD) {
        $W.logger.warn(`Event dropped due to being internal Sentry Error.
Event: ${$W.getEventDescription(A)}`);
      }
      return true;
    }
    if (vUQ(A, B.ignoreErrors)) {
      if (wf.DEBUG_BUILD) {
        $W.logger.warn(`Event dropped due to being matched by \`ignoreErrors\` option.
Event: ${$W.getEventDescription(A)}`);
      }
      return true;
    }
    if (bUQ(A, B.ignoreTransactions)) {
      if (wf.DEBUG_BUILD) {
        $W.logger.warn(`Event dropped due to being matched by \`ignoreTransactions\` option.
Event: ${$W.getEventDescription(A)}`);
      }
      return true;
    }
    if (fUQ(A, B.denyUrls)) {
      if (wf.DEBUG_BUILD) {
        $W.logger.warn(`Event dropped due to being matched by \`denyUrls\` option.
Event: ${$W.getEventDescription(A)}.
Url: ${VV1(A)}`);
      }
      return true;
    }
    if (!hUQ(A, B.allowUrls)) {
      if (wf.DEBUG_BUILD) {
        $W.logger.warn(`Event dropped due to not being matched by \`allowUrls\` option.
Event: ${$W.getEventDescription(A)}.
Url: ${VV1(A)}`);
      }
      return true;
    }
    return false;
  }
  function vUQ(A, B) {
    if (A.type || !B || !B.length) {
      return false;
    }
    return gUQ(A).some(Q => $W.stringMatchesSomePattern(Q, B));
  }
  function bUQ(A, B) {
    if (A.type !== "transaction" || !B || !B.length) {
      return false;
    }
    let Q = A.transaction;
    if (Q) {
      return $W.stringMatchesSomePattern(Q, B);
    } else {
      return false;
    }
  }
  function fUQ(A, B) {
    if (!B || !B.length) {
      return false;
    }
    let Q = VV1(A);
    if (!Q) {
      return false;
    } else {
      return $W.stringMatchesSomePattern(Q, B);
    }
  }
  function hUQ(A, B) {
    if (!B || !B.length) {
      return true;
    }
    let Q = VV1(A);
    if (!Q) {
      return true;
    } else {
      return $W.stringMatchesSomePattern(Q, B);
    }
  }
  function gUQ(A) {
    let B = [];
    if (A.message) {
      B.push(A.message);
    }
    let Q;
    try {
      Q = A.exception.values[A.exception.values.length - 1];
    } catch (Z) {}
    if (Q) {
      if (Q.value) {
        B.push(Q.value);
        if (Q.type) {
          B.push(`${Q.type}: ${Q.value}`);
        }
      }
    }
    if (wf.DEBUG_BUILD && B.length === 0) {
      $W.logger.error(`Could not extract message for event ${$W.getEventDescription(A)}`);
    }
    return B;
  }
  function uUQ(A) {
    try {
      return A.exception.values[0].type === "SentryError";
    } catch (B) {}
    return false;
  }
  function mUQ(A = []) {
    for (let B = A.length - 1; B >= 0; B--) {
      let Q = A[B];
      if (Q && Q.filename !== "<anonymous>" && Q.filename !== "[native code]") {
        return Q.filename || null;
      }
    }
    return null;
  }
  function VV1(A) {
    try {
      let B;
      try {
        B = A.exception.values[0].stacktrace.frames;
      } catch (Q) {}
      if (B) {
        return mUQ(B);
      } else {
        return null;
      }
    } catch (B) {
      if (wf.DEBUG_BUILD) {
        $W.logger.error(`Cannot extract url for event ${$W.getEventDescription(A)}`);
      }
      return null;
    }
  }
  $c0.InboundFilters = kUQ;
  $c0.inboundFiltersIntegration = Ec0;
}