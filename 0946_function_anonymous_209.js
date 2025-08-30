vd0 => {
  Object.defineProperty(vd0, "__esModule", {
    value: true
  });
  var UK = EA();
  var kd0 = pY();
  var xd0 = 30;
  function hCQ(A, B, Q = UK.makePromiseBuffer(A.bufferSize || xd0)) {
    let Z = {};
    let G = I => Q.drain(I);
    function Y(I) {
      let W = [];
      UK.forEachEnvelopeItem(I, (V, K) => {
        let H = UK.envelopeItemTypeToDataCategory(K);
        if (UK.isRateLimited(Z, H)) {
          let z = _d0(V, K);
          A.recordDroppedEvent("ratelimit_backoff", H, z);
        } else {
          W.push(V);
        }
      });
      if (W.length === 0) {
        return UK.resolvedSyncPromise();
      }
      let J = UK.createEnvelope(I[0], W);
      let X = V => {
        UK.forEachEnvelopeItem(J, (K, H) => {
          let z = _d0(K, H);
          A.recordDroppedEvent(V, UK.envelopeItemTypeToDataCategory(H), z);
        });
      };
      let F = () => B({
        body: UK.serializeEnvelope(J, A.textEncoder)
      }).then(V => {
        if (V.statusCode !== undefined && (V.statusCode < 200 || V.statusCode >= 300)) {
          if (kd0.DEBUG_BUILD) {
            UK.logger.warn(`Sentry responded with status code ${V.statusCode} to sent event.`);
          }
        }
        Z = UK.updateRateLimits(Z, V);
        return V;
      }, V => {
        X("network_error");
        throw V;
      });
      return Q.add(F).then(V => V, V => {
        if (V instanceof UK.SentryError) {
          if (kd0.DEBUG_BUILD) {
            UK.logger.error("Skipped sending event because buffer is full.");
          }
          X("queue_overflow");
          return UK.resolvedSyncPromise();
        } else {
          throw V;
        }
      });
    }
    Y.__sentry__baseTransport__ = true;
    return {
      send: Y,
      flush: G
    };
  }
  function _d0(A, B) {
    if (B !== "event" && B !== "transaction") {
      return;
    }
    if (Array.isArray(A)) {
      return A[1];
    } else {
      return undefined;
    }
  }
  vd0.DEFAULT_TRANSPORT_BUFFER_SIZE = xd0;
  vd0.createTransport = hCQ;
}