Qm0 => {
  Object.defineProperty(Qm0, "__esModule", {
    value: true
  });
  var tH = EA();
  var oFQ = jl();
  var tu0 = l21();
  var sc1 = gF1();
  var ac1 = hF1();
  var tFQ = DK();
  function eFQ(A, B, Q, Z, G, Y) {
    let {
      normalizeDepth: I = 3,
      normalizeMaxBreadth: W = 1000
    } = A;
    let J = {
      ...B,
      event_id: B.event_id || Q.event_id || tH.uuid4(),
      timestamp: B.timestamp || tH.dateTimestampInSeconds()
    };
    let X = Q.integrations || A.integrations.map(C => C.name);
    AVQ(J, A);
    BVQ(J, X);
    if (B.type === undefined) {
      Am0(J, A.stackParser);
    }
    let F = ZVQ(Z, Q.captureContext);
    if (Q.mechanism) {
      tH.addExceptionMechanism(J, Q.mechanism);
    }
    let V = G && G.getEventProcessors ? G.getEventProcessors() : [];
    let K = sc1.getGlobalScope().getScopeData();
    if (Y) {
      let C = Y.getScopeData();
      ac1.mergeScopeData(K, C);
    }
    if (F) {
      let C = F.getScopeData();
      ac1.mergeScopeData(K, C);
    }
    let H = [...(Q.attachments || []), ...K.attachments];
    if (H.length) {
      Q.attachments = H;
    }
    ac1.applyScopeDataToEvent(J, K);
    let z = [...V, ...tu0.getGlobalEventProcessors(), ...K.eventProcessors];
    return tu0.notifyEventProcessors(z, J, Q).then(C => {
      if (C) {
        Bm0(C);
      }
      if (typeof I === "number" && I > 0) {
        return QVQ(C, I, W);
      }
      return C;
    });
  }
  function AVQ(A, B) {
    let {
      environment: Q,
      release: Z,
      dist: G,
      maxValueLength: Y = 250
    } = B;
    if (!("environment" in A)) {
      A.environment = "environment" in B ? Q : oFQ.DEFAULT_ENVIRONMENT;
    }
    if (A.release === undefined && Z !== undefined) {
      A.release = Z;
    }
    if (A.dist === undefined && G !== undefined) {
      A.dist = G;
    }
    if (A.message) {
      A.message = tH.truncate(A.message, Y);
    }
    let I = A.exception && A.exception.values && A.exception.values[0];
    if (I && I.value) {
      I.value = tH.truncate(I.value, Y);
    }
    let W = A.request;
    if (W && W.url) {
      W.url = tH.truncate(W.url, Y);
    }
  }
  var eu0 = new WeakMap();
  function Am0(A, B) {
    let Q = tH.GLOBAL_OBJ._sentryDebugIds;
    if (!Q) {
      return;
    }
    let Z;
    let G = eu0.get(B);
    if (G) {
      Z = G;
    } else {
      Z = new Map();
      eu0.set(B, Z);
    }
    let Y = Object.keys(Q).reduce((I, W) => {
      let J;
      let X = Z.get(W);
      if (X) {
        J = X;
      } else {
        J = B(W);
        Z.set(W, J);
      }
      for (let F = J.length - 1; F >= 0; F--) {
        let V = J[F];
        if (V.filename) {
          I[V.filename] = Q[W];
          break;
        }
      }
      return I;
    }, {});
    try {
      A.exception.values.forEach(I => {
        I.stacktrace.frames.forEach(W => {
          if (W.filename) {
            W.debug_id = Y[W.filename];
          }
        });
      });
    } catch (I) {}
  }
  function Bm0(A) {
    let B = {};
    try {
      A.exception.values.forEach(Z => {
        Z.stacktrace.frames.forEach(G => {
          if (G.debug_id) {
            if (G.abs_path) {
              B[G.abs_path] = G.debug_id;
            } else if (G.filename) {
              B[G.filename] = G.debug_id;
            }
            delete G.debug_id;
          }
        });
      });
    } catch (Z) {}
    if (Object.keys(B).length === 0) {
      return;
    }
    A.debug_meta = A.debug_meta || {};
    A.debug_meta.images = A.debug_meta.images || [];
    let Q = A.debug_meta.images;
    Object.keys(B).forEach(Z => {
      Q.push({
        type: "sourcemap",
        code_file: Z,
        debug_id: B[Z]
      });
    });
  }
  function BVQ(A, B) {
    if (B.length > 0) {
      A.sdk = A.sdk || {};
      A.sdk.integrations = [...(A.sdk.integrations || []), ...B];
    }
  }
  function QVQ(A, B, Q) {
    if (!A) {
      return null;
    }
    let Z = {
      ...A,
      ...(A.breadcrumbs && {
        breadcrumbs: A.breadcrumbs.map(G => ({
          ...G,
          ...(G.data && {
            data: tH.normalize(G.data, B, Q)
          })
        }))
      }),
      ...(A.user && {
        user: tH.normalize(A.user, B, Q)
      }),
      ...(A.contexts && {
        contexts: tH.normalize(A.contexts, B, Q)
      }),
      ...(A.extra && {
        extra: tH.normalize(A.extra, B, Q)
      })
    };
    if (A.contexts && A.contexts.trace && Z.contexts) {
      Z.contexts.trace = A.contexts.trace;
      if (A.contexts.trace.data) {
        Z.contexts.trace.data = tH.normalize(A.contexts.trace.data, B, Q);
      }
    }
    if (A.spans) {
      Z.spans = A.spans.map(G => {
        let Y = tFQ.spanToJSON(G).data;
        if (Y) {
          G.data = tH.normalize(Y, B, Q);
        }
        return G;
      });
    }
    return Z;
  }
  function ZVQ(A, B) {
    if (!B) {
      return A;
    }
    let Q = A ? A.clone() : new sc1.Scope();
    Q.update(B);
    return Q;
  }
  function GVQ(A) {
    if (!A) {
      return;
    }
    if (YVQ(A)) {
      return {
        captureContext: A
      };
    }
    if (WVQ(A)) {
      return {
        captureContext: A
      };
    }
    return A;
  }
  function YVQ(A) {
    return A instanceof sc1.Scope || typeof A === "function";
  }
  var IVQ = ["user", "level", "extra", "contexts", "tags", "fingerprint", "requestSession", "propagationContext"];
  function WVQ(A) {
    return Object.keys(A).some(B => IVQ.includes(B));
  }
  Qm0.applyDebugIds = Am0;
  Qm0.applyDebugMeta = Bm0;
  Qm0.parseEventHintOrCaptureContext = GVQ;
  Qm0.prepareEvent = eFQ;
}