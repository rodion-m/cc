Yu0 => {
  Object.defineProperty(Yu0, "__esModule", {
    value: true
  });
  var xYQ = id1();
  var vYQ = f21();
  var Zu0 = oD();
  function bYQ(A, B = []) {
    return [A, B];
  }
  function fYQ(A, B) {
    let [Q, Z] = A;
    return [Q, [...Z, B]];
  }
  function Gu0(A, B) {
    let Q = A[1];
    for (let Z of Q) {
      let G = Z[0].type;
      if (B(Z, G)) {
        return true;
      }
    }
    return false;
  }
  function hYQ(A, B) {
    return Gu0(A, (Q, Z) => B.includes(Z));
  }
  function kc1(A, B) {
    return (B || new TextEncoder()).encode(A);
  }
  function gYQ(A, B) {
    let [Q, Z] = A;
    let G = JSON.stringify(Q);
    function Y(I) {
      if (typeof G === "string") {
        G = typeof I === "string" ? G + I : [kc1(G, B), I];
      } else {
        G.push(typeof I === "string" ? kc1(I, B) : I);
      }
    }
    for (let I of Z) {
      let [W, J] = I;
      Y(`
${JSON.stringify(W)}
`);
      if (typeof J === "string" || J instanceof Uint8Array) {
        Y(J);
      } else {
        let X;
        try {
          X = JSON.stringify(J);
        } catch (F) {
          X = JSON.stringify(vYQ.normalize(J));
        }
        Y(X);
      }
    }
    if (typeof G === "string") {
      return G;
    } else {
      return uYQ(G);
    }
  }
  function uYQ(A) {
    let B = A.reduce((G, Y) => G + Y.length, 0);
    let Q = new Uint8Array(B);
    let Z = 0;
    for (let G of A) {
      Q.set(G, Z);
      Z += G.length;
    }
    return Q;
  }
  function mYQ(A, B, Q) {
    let Z = typeof A === "string" ? B.encode(A) : A;
    function G(J) {
      let X = Z.subarray(0, J);
      Z = Z.subarray(J + 1);
      return X;
    }
    function Y() {
      let J = Z.indexOf(10);
      if (J < 0) {
        J = Z.length;
      }
      return JSON.parse(Q.decode(G(J)));
    }
    let I = Y();
    let W = [];
    while (Z.length) {
      let J = Y();
      let X = typeof J.length === "number" ? J.length : undefined;
      W.push([J, X ? G(X) : Y()]);
    }
    return [I, W];
  }
  function dYQ(A, B) {
    let Q = typeof A.data === "string" ? kc1(A.data, B) : A.data;
    return [Zu0.dropUndefinedKeys({
      type: "attachment",
      length: Q.length,
      filename: A.filename,
      content_type: A.contentType,
      attachment_type: A.attachmentType
    }), Q];
  }
  var cYQ = {
    session: "session",
    sessions: "session",
    attachment: "attachment",
    transaction: "transaction",
    event: "error",
    client_report: "internal",
    user_report: "default",
    profile: "profile",
    replay_event: "replay",
    replay_recording: "replay",
    check_in: "monitor",
    feedback: "feedback",
    span: "span",
    statsd: "metric_bucket"
  };
  function lYQ(A) {
    return cYQ[A];
  }
  function pYQ(A) {
    if (!A || !A.sdk) {
      return;
    }
    let {
      name: B,
      version: Q
    } = A.sdk;
    return {
      name: B,
      version: Q
    };
  }
  function iYQ(A, B, Q, Z) {
    let G = A.sdkProcessingMetadata && A.sdkProcessingMetadata.dynamicSamplingContext;
    return {
      event_id: A.event_id,
      sent_at: new Date().toISOString(),
      ...(B && {
        sdk: B
      }),
      ...(!!Q && Z && {
        dsn: xYQ.dsnToString(Z)
      }),
      ...(G && {
        trace: Zu0.dropUndefinedKeys({
          ...G
        })
      })
    };
  }
  Yu0.addItemToEnvelope = fYQ;
  Yu0.createAttachmentEnvelopeItem = dYQ;
  Yu0.createEnvelope = bYQ;
  Yu0.createEventEnvelopeHeaders = iYQ;
  Yu0.envelopeContainsItemType = hYQ;
  Yu0.envelopeItemTypeToDataCategory = lYQ;
  Yu0.forEachEnvelopeItem = Gu0;
  Yu0.getSdkMetadataForEnvelopeHeader = pYQ;
  Yu0.parseEnvelope = mYQ;
  Yu0.serializeEnvelope = gYQ;
}