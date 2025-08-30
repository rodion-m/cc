BzB => {
  Object.defineProperty(BzB, "__esModule", {
    value: true
  });
  BzB.ObservableRegistry = undefined;
  var DA5 = F9();
  var tHB = Hx1();
  var eHB = oHB();
  var jG1 = vw();
  class AzB {
    _callbacks = [];
    _batchCallbacks = [];
    addCallback(A, B) {
      if (this._findCallback(A, B) >= 0) {
        return;
      }
      this._callbacks.push({
        callback: A,
        instrument: B
      });
    }
    removeCallback(A, B) {
      let Q = this._findCallback(A, B);
      if (Q < 0) {
        return;
      }
      this._callbacks.splice(Q, 1);
    }
    addBatchCallback(A, B) {
      let Q = new Set(B.filter(tHB.isObservableInstrument));
      if (Q.size === 0) {
        DA5.diag.error("BatchObservableCallback is not associated with valid instruments", B);
        return;
      }
      if (this._findBatchCallback(A, Q) >= 0) {
        return;
      }
      this._batchCallbacks.push({
        callback: A,
        instruments: Q
      });
    }
    removeBatchCallback(A, B) {
      let Q = new Set(B.filter(tHB.isObservableInstrument));
      let Z = this._findBatchCallback(A, Q);
      if (Z < 0) {
        return;
      }
      this._batchCallbacks.splice(Z, 1);
    }
    async observe(A, B) {
      let Q = this._observeCallbacks(A, B);
      let Z = this._observeBatchCallbacks(A, B);
      return (await jG1.PromiseAllSettled([...Q, ...Z])).filter(jG1.isPromiseAllSettledRejectionResult).map(I => I.reason);
    }
    _observeCallbacks(A, B) {
      return this._callbacks.map(async ({
        callback: Q,
        instrument: Z
      }) => {
        let G = new eHB.ObservableResultImpl(Z._descriptor.name, Z._descriptor.valueType);
        let Y = Promise.resolve(Q(G));
        if (B != null) {
          Y = jG1.callWithTimeout(Y, B);
        }
        await Y;
        Z._metricStorages.forEach(I => {
          I.record(G._buffer, A);
        });
      });
    }
    _observeBatchCallbacks(A, B) {
      return this._batchCallbacks.map(async ({
        callback: Q,
        instruments: Z
      }) => {
        let G = new eHB.BatchObservableResultImpl();
        let Y = Promise.resolve(Q(G));
        if (B != null) {
          Y = jG1.callWithTimeout(Y, B);
        }
        await Y;
        Z.forEach(I => {
          let W = G._buffer.get(I);
          if (W == null) {
            return;
          }
          I._metricStorages.forEach(J => {
            J.record(W, A);
          });
        });
      });
    }
    _findCallback(A, B) {
      return this._callbacks.findIndex(Q => {
        return Q.callback === A && Q.instrument === B;
      });
    }
    _findBatchCallback(A, B) {
      return this._batchCallbacks.findIndex(Q => {
        return Q.callback === A && jG1.setEquals(Q.instruments, B);
      });
    }
  }
  BzB.ObservableRegistry = AzB;
}