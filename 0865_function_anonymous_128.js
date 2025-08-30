mh0 => {
  Object.defineProperty(mh0, "__esModule", {
    value: true
  });
  var Q3Q = oD();
  var ed1 = y21();
  var Z3Q = bX();
  function G3Q() {
    let A = Z3Q.GLOBAL_OBJ;
    let B = A.crypto || A.msCrypto;
    let Q = () => Math.random() * 16;
    try {
      if (B && B.randomUUID) {
        return B.randomUUID().replace(/-/g, "");
      }
      if (B && B.getRandomValues) {
        Q = () => {
          let Z = new Uint8Array(1);
          B.getRandomValues(Z);
          return Z[0];
        };
      }
    } catch (Z) {}
    return ([10000000] + 1000 + 4000 + 8000 + 100000000000).replace(/[018]/g, Z => (Z ^ (Q() & 15) >> Z / 4).toString(16));
  }
  function uh0(A) {
    if (A.exception && A.exception.values) {
      return A.exception.values[0];
    } else {
      return undefined;
    }
  }
  function Y3Q(A) {
    let {
      message: B,
      event_id: Q
    } = A;
    if (B) {
      return B;
    }
    let Z = uh0(A);
    if (Z) {
      if (Z.type && Z.value) {
        return `${Z.type}: ${Z.value}`;
      }
      return Z.type || Z.value || Q || "<unknown>";
    }
    return Q || "<unknown>";
  }
  function I3Q(A, B, Q) {
    let Z = A.exception = A.exception || {};
    let G = Z.values = Z.values || [];
    let Y = G[0] = G[0] || {};
    if (!Y.value) {
      Y.value = B || "";
    }
    if (!Y.type) {
      Y.type = Q || "Error";
    }
  }
  function W3Q(A, B) {
    let Q = uh0(A);
    if (!Q) {
      return;
    }
    let Z = {
      type: "generic",
      handled: true
    };
    let G = Q.mechanism;
    Q.mechanism = {
      ...Z,
      ...G,
      ...B
    };
    if (B && "data" in B) {
      let Y = {
        ...(G && G.data),
        ...B.data
      };
      Q.mechanism.data = Y;
    }
  }
  var J3Q = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/;
  function X3Q(A) {
    let B = A.match(J3Q) || [];
    let Q = parseInt(B[1], 10);
    let Z = parseInt(B[2], 10);
    let G = parseInt(B[3], 10);
    return {
      buildmetadata: B[5],
      major: isNaN(Q) ? undefined : Q,
      minor: isNaN(Z) ? undefined : Z,
      patch: isNaN(G) ? undefined : G,
      prerelease: B[4]
    };
  }
  function F3Q(A, B, Q = 5) {
    if (B.lineno === undefined) {
      return;
    }
    let Z = A.length;
    let G = Math.max(Math.min(Z - 1, B.lineno - 1), 0);
    B.pre_context = A.slice(Math.max(0, G - Q), G).map(Y => ed1.snipLine(Y, 0));
    B.context_line = ed1.snipLine(A[Math.min(Z - 1, G)], B.colno || 0);
    B.post_context = A.slice(Math.min(G + 1, Z), G + 1 + Q).map(Y => ed1.snipLine(Y, 0));
  }
  function V3Q(A) {
    if (A && A.__sentry_captured__) {
      return true;
    }
    try {
      Q3Q.addNonEnumerableProperty(A, "__sentry_captured__", true);
    } catch (B) {}
    return false;
  }
  function K3Q(A) {
    if (Array.isArray(A)) {
      return A;
    } else {
      return [A];
    }
  }
  mh0.addContextToFrame = F3Q;
  mh0.addExceptionMechanism = W3Q;
  mh0.addExceptionTypeValue = I3Q;
  mh0.arrayify = K3Q;
  mh0.checkOrSetAlreadyCaught = V3Q;
  mh0.getEventDescription = Y3Q;
  mh0.parseSemver = X3Q;
  mh0.uuid4 = G3Q;
}