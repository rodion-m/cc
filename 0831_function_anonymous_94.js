Bf0 => {
  Object.defineProperty(Bf0, "__esModule", {
    value: true
  });
  Bf0.StatsigSession = Bf0.SessionID = undefined;
  var C6Q = L21();
  var U6Q = vX();
  var rb0 = BR();
  var ob0 = rX1();
  var tb0 = 1800000;
  var eb0 = 14400000;
  var ZF1 = {};
  Bf0.SessionID = {
    get: A => {
      return Bf0.StatsigSession.get(A).data.sessionID;
    }
  };
  Bf0.StatsigSession = {
    get: A => {
      if (ZF1[A] == null) {
        ZF1[A] = E6Q(A);
      }
      let B = ZF1[A];
      return w6Q(B);
    },
    overrideInitialSessionID: (A, B) => {
      ZF1[B] = $6Q(A, B);
    }
  };
  function E6Q(A) {
    let B = M6Q(A);
    let Q = Date.now();
    if (!B) {
      B = {
        sessionID: ob0.getUUID(),
        startTime: Q,
        lastUpdate: Q
      };
    }
    return {
      data: B,
      sdkKey: A
    };
  }
  function $6Q(A, B) {
    let Q = Date.now();
    return {
      data: {
        sessionID: A,
        startTime: Q,
        lastUpdate: Q
      },
      sdkKey: B
    };
  }
  function w6Q(A) {
    let B = Date.now();
    let Q = A.data;
    if (q6Q(Q) || N6Q(Q)) {
      Q.sessionID = ob0.getUUID();
      Q.startTime = B;
    }
    Q.lastUpdate = B;
    L6Q(Q, A.sdkKey);
    clearTimeout(A.idleTimeoutID);
    clearTimeout(A.ageTimeoutID);
    let Z = B - Q.startTime;
    let G = A.sdkKey;
    A.idleTimeoutID = sb0(G, tb0);
    A.ageTimeoutID = sb0(G, eb0 - Z);
    return A;
  }
  function sb0(A, B) {
    return setTimeout(() => {
      let Q = __STATSIG__ === null || __STATSIG__ === undefined ? undefined : __STATSIG__.instance(A);
      if (Q) {
        Q.$emt({
          name: "session_expired"
        });
      }
    }, B);
  }
  function q6Q({
    lastUpdate: A
  }) {
    return Date.now() - A > tb0;
  }
  function N6Q({
    startTime: A
  }) {
    return Date.now() - A > eb0;
  }
  function Af0(A) {
    return `statsig.session_id.${C6Q._getStorageKey(A)}`;
  }
  function L6Q(A, B) {
    let Q = Af0(B);
    try {
      rb0._setObjectInStorage(Q, A);
    } catch (Z) {
      U6Q.Log.warn("Failed to save SessionID");
    }
  }
  function M6Q(A) {
    let B = Af0(A);
    return rb0._getObjectFromStorage(B);
  }
}