Vm0 => {
  Object.defineProperty(Vm0, "__esModule", {
    value: true
  });
  var n21 = EA();
  var DKQ = Cf();
  var CKQ = kl();
  var Fm0 = DK();
  function UKQ(A, B) {
    let {
      fingerprint: Q,
      span: Z,
      breadcrumbs: G,
      sdkProcessingMetadata: Y
    } = B;
    $KQ(A, B);
    if (Z) {
      NKQ(A, Z);
    }
    LKQ(A, Q);
    wKQ(A, G);
    qKQ(A, Y);
  }
  function EKQ(A, B) {
    let {
      extra: Q,
      tags: Z,
      user: G,
      contexts: Y,
      level: I,
      sdkProcessingMetadata: W,
      breadcrumbs: J,
      fingerprint: X,
      eventProcessors: F,
      attachments: V,
      propagationContext: K,
      transactionName: H,
      span: z
    } = B;
    _l(A, "extra", Q);
    _l(A, "tags", Z);
    _l(A, "user", G);
    _l(A, "contexts", Y);
    _l(A, "sdkProcessingMetadata", W);
    if (I) {
      A.level = I;
    }
    if (H) {
      A.transactionName = H;
    }
    if (z) {
      A.span = z;
    }
    if (J.length) {
      A.breadcrumbs = [...A.breadcrumbs, ...J];
    }
    if (X.length) {
      A.fingerprint = [...A.fingerprint, ...X];
    }
    if (F.length) {
      A.eventProcessors = [...A.eventProcessors, ...F];
    }
    if (V.length) {
      A.attachments = [...A.attachments, ...V];
    }
    A.propagationContext = {
      ...A.propagationContext,
      ...K
    };
  }
  function _l(A, B, Q) {
    if (Q && Object.keys(Q).length) {
      A[B] = {
        ...A[B]
      };
      for (let Z in Q) {
        if (Object.prototype.hasOwnProperty.call(Q, Z)) {
          A[B][Z] = Q[Z];
        }
      }
    }
  }
  function $KQ(A, B) {
    let {
      extra: Q,
      tags: Z,
      user: G,
      contexts: Y,
      level: I,
      transactionName: W
    } = B;
    let J = n21.dropUndefinedKeys(Q);
    if (J && Object.keys(J).length) {
      A.extra = {
        ...J,
        ...A.extra
      };
    }
    let X = n21.dropUndefinedKeys(Z);
    if (X && Object.keys(X).length) {
      A.tags = {
        ...X,
        ...A.tags
      };
    }
    let F = n21.dropUndefinedKeys(G);
    if (F && Object.keys(F).length) {
      A.user = {
        ...F,
        ...A.user
      };
    }
    let V = n21.dropUndefinedKeys(Y);
    if (V && Object.keys(V).length) {
      A.contexts = {
        ...V,
        ...A.contexts
      };
    }
    if (I) {
      A.level = I;
    }
    if (W) {
      A.transaction = W;
    }
  }
  function wKQ(A, B) {
    let Q = [...(A.breadcrumbs || []), ...B];
    A.breadcrumbs = Q.length ? Q : undefined;
  }
  function qKQ(A, B) {
    A.sdkProcessingMetadata = {
      ...A.sdkProcessingMetadata,
      ...B
    };
  }
  function NKQ(A, B) {
    A.contexts = {
      trace: Fm0.spanToTraceContext(B),
      ...A.contexts
    };
    let Q = CKQ.getRootSpan(B);
    if (Q) {
      A.sdkProcessingMetadata = {
        dynamicSamplingContext: DKQ.getDynamicSamplingContextFromSpan(B),
        ...A.sdkProcessingMetadata
      };
      let Z = Fm0.spanToJSON(Q).description;
      if (Z) {
        A.tags = {
          transaction: Z,
          ...A.tags
        };
      }
    }
  }
  function LKQ(A, B) {
    A.fingerprint = A.fingerprint ? n21.arrayify(A.fingerprint) : [];
    if (B) {
      A.fingerprint = A.fingerprint.concat(B);
    }
    if (A.fingerprint && !A.fingerprint.length) {
      delete A.fingerprint;
    }
  }
  Vm0.applyScopeDataToEvent = UKQ;
  Vm0.mergeAndOverwriteScopeData = _l;
  Vm0.mergeScopeData = EKQ;
}