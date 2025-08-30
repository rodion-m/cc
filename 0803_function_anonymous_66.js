Rv0 => {
  Object.defineProperty(Rv0, "__esModule", {
    value: true
  });
  Rv0.Diagnostics = undefined;
  var bX1 = new Map();
  var Wd1 = "start";
  var Jd1 = "end";
  var v9Q = "statsig::diagnostics";
  Rv0.Diagnostics = {
    _getMarkers: A => {
      return bX1.get(A);
    },
    _markInitOverallStart: A => {
      Kl(A, Vl({}, Wd1, "overall"));
    },
    _markInitOverallEnd: (A, B, Q) => {
      Kl(A, Vl({
        success: B,
        error: B ? undefined : {
          name: "InitializeError",
          message: "Failed to initialize"
        },
        evaluationDetails: Q
      }, Jd1, "overall"));
    },
    _markInitNetworkReqStart: (A, B) => {
      Kl(A, Vl(B, Wd1, "initialize", "network_request"));
    },
    _markInitNetworkReqEnd: (A, B) => {
      Kl(A, Vl(B, Jd1, "initialize", "network_request"));
    },
    _markInitProcessStart: A => {
      Kl(A, Vl({}, Wd1, "initialize", "process"));
    },
    _markInitProcessEnd: (A, B) => {
      Kl(A, Vl(B, Jd1, "initialize", "process"));
    },
    _clearMarkers: A => {
      bX1.delete(A);
    },
    _formatError(A) {
      if (!A || typeof A !== "object") {
        return;
      }
      return {
        code: Xd1(A, "code"),
        name: Xd1(A, "name"),
        message: Xd1(A, "message")
      };
    },
    _getDiagnosticsData(A, B, Q, Z) {
      var G;
      return {
        success: A?.ok === true,
        statusCode: A?.status,
        sdkRegion: (G = A?.headers) === null || G === undefined ? undefined : G.get("x-statsig-region"),
        isDelta: Q.includes("\"is_delta\":true") === true ? true : undefined,
        attempt: B,
        error: Rv0.Diagnostics._formatError(Z)
      };
    },
    _enqueueDiagnosticsEvent(A, B, Q, Z) {
      let G = Rv0.Diagnostics._getMarkers(Q);
      if (G == null || G.length <= 0) {
        return -1;
      }
      let Y = G[G.length - 1].timestamp - G[0].timestamp;
      Rv0.Diagnostics._clearMarkers(Q);
      let I = b9Q(A, {
        context: "initialize",
        markers: G.slice(),
        statsigOptions: Z
      });
      B.enqueue(I);
      return Y;
    }
  };
  function Vl(A, B, Q, Z) {
    return Object.assign({
      key: Q,
      action: B,
      step: Z,
      timestamp: Date.now()
    }, A);
  }
  function b9Q(A, B) {
    return {
      eventName: v9Q,
      user: A,
      value: null,
      metadata: B,
      time: Date.now()
    };
  }
  function Kl(A, B) {
    let Z = bX1.get(A) ?? [];
    Z.push(B);
    bX1.set(A, Z);
  }
  function Xd1(A, B) {
    if (B in A) {
      return A[B];
    }
    return;
  }
}