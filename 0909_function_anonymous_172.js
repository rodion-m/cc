iu0 => {
  Object.defineProperty(iu0, "__esModule", {
    value: true
  });
  var p21 = EA();
  function _FQ(A) {
    let B = p21.timestampInSeconds();
    let Q = {
      sid: p21.uuid4(),
      init: true,
      timestamp: B,
      started: B,
      duration: 0,
      status: "ok",
      errors: 0,
      ignoreDuration: false,
      toJSON: () => vFQ(Q)
    };
    if (A) {
      ic1(Q, A);
    }
    return Q;
  }
  function ic1(A, B = {}) {
    if (B.user) {
      if (!A.ipAddress && B.user.ip_address) {
        A.ipAddress = B.user.ip_address;
      }
      if (!A.did && !B.did) {
        A.did = B.user.id || B.user.email || B.user.username;
      }
    }
    A.timestamp = B.timestamp || p21.timestampInSeconds();
    if (B.abnormal_mechanism) {
      A.abnormal_mechanism = B.abnormal_mechanism;
    }
    if (B.ignoreDuration) {
      A.ignoreDuration = B.ignoreDuration;
    }
    if (B.sid) {
      A.sid = B.sid.length === 32 ? B.sid : p21.uuid4();
    }
    if (B.init !== undefined) {
      A.init = B.init;
    }
    if (!A.did && B.did) {
      A.did = `${B.did}`;
    }
    if (typeof B.started === "number") {
      A.started = B.started;
    }
    if (A.ignoreDuration) {
      A.duration = undefined;
    } else if (typeof B.duration === "number") {
      A.duration = B.duration;
    } else {
      let Q = A.timestamp - A.started;
      A.duration = Q >= 0 ? Q : 0;
    }
    if (B.release) {
      A.release = B.release;
    }
    if (B.environment) {
      A.environment = B.environment;
    }
    if (!A.ipAddress && B.ipAddress) {
      A.ipAddress = B.ipAddress;
    }
    if (!A.userAgent && B.userAgent) {
      A.userAgent = B.userAgent;
    }
    if (typeof B.errors === "number") {
      A.errors = B.errors;
    }
    if (B.status) {
      A.status = B.status;
    }
  }
  function xFQ(A, B) {
    let Q = {};
    if (B) {
      Q = {
        status: B
      };
    } else if (A.status === "ok") {
      Q = {
        status: "exited"
      };
    }
    ic1(A, Q);
  }
  function vFQ(A) {
    return p21.dropUndefinedKeys({
      sid: `${A.sid}`,
      init: A.init,
      started: new Date(A.started * 1000).toISOString(),
      timestamp: new Date(A.timestamp * 1000).toISOString(),
      status: A.status,
      errors: A.errors,
      did: typeof A.did === "number" || typeof A.did === "string" ? `${A.did}` : undefined,
      duration: A.duration,
      abnormal_mechanism: A.abnormal_mechanism,
      attrs: {
        release: A.release,
        environment: A.environment,
        ip_address: A.ipAddress,
        user_agent: A.userAgent
      }
    });
  }
  iu0.closeSession = xFQ;
  iu0.makeSession = _FQ;
  iu0.updateSession = ic1;
}