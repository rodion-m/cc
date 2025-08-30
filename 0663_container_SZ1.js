class SZ1 {
  constructor(A) {
    this._options = A;
    this._requestMessageId = 0;
    this._requestHandlers = new Map();
    this._requestHandlerAbortControllers = new Map();
    this._notificationHandlers = new Map();
    this._responseHandlers = new Map();
    this._progressHandlers = new Map();
    this._timeoutInfo = new Map();
    this._pendingDebouncedNotifications = new Set();
    this.setNotificationHandler(vy1, B => {
      let Q = this._requestHandlerAbortControllers.get(B.params.requestId);
      if (Q !== null && Q !== undefined) {
        Q.abort(B.params.reason);
      }
    });
    this.setNotificationHandler(hy1, B => {
      this._onprogress(B);
    });
    this.setRequestHandler(fy1, B => ({}));
  }
  _setupTimeout(A, B, Q, Z, G = false) {
    this._timeoutInfo.set(A, {
      timeoutId: setTimeout(Z, B),
      startTime: Date.now(),
      timeout: B,
      maxTotalTimeout: Q,
      resetTimeoutOnProgress: G,
      onTimeout: Z
    });
  }
  _resetTimeout(A) {
    let B = this._timeoutInfo.get(A);
    if (!B) {
      return false;
    }
    let Q = Date.now() - B.startTime;
    if (B.maxTotalTimeout && Q >= B.maxTotalTimeout) {
      this._timeoutInfo.delete(A);
      throw new qV(wV.RequestTimeout, "Maximum total timeout exceeded", {
        maxTotalTimeout: B.maxTotalTimeout,
        totalElapsed: Q
      });
    }
    clearTimeout(B.timeoutId);
    B.timeoutId = setTimeout(B.onTimeout, B.timeout);
    return true;
  }
  _cleanupTimeout(A) {
    let B = this._timeoutInfo.get(A);
    if (B) {
      clearTimeout(B.timeoutId);
      this._timeoutInfo.delete(A);
    }
  }
  async connect(A) {
    this._transport = A;
    let G = this.transport?.onclose;
    this._transport.onclose = () => {
      if (G !== null && G !== undefined) {
        G();
      }
      this._onclose();
    };
    let Y = this.transport?.onerror;
    this._transport.onerror = W => {
      if (Y !== null && Y !== undefined) {
        Y(W);
      }
      this._onerror(W);
    };
    let I = this._transport?.onmessage;
    this._transport.onmessage = (W, J) => {
      if (I !== null && I !== undefined) {
        I(W, J);
      }
      if (MZ1(W) || L0B(W)) {
        this._onresponse(W);
      } else if (xy1(W)) {
        this._onrequest(W, J);
      } else if (w0B(W)) {
        this._onnotification(W);
      } else {
        this._onerror(new Error(`Unknown message type: ${JSON.stringify(W)}`));
      }
    };
    await this._transport.start();
  }
  _onclose() {
    var A;
    let B = this._responseHandlers;
    this._responseHandlers = new Map();
    this._progressHandlers.clear();
    this._pendingDebouncedNotifications.clear();
    this._transport = undefined;
    if ((A = this.onclose) !== null && A !== undefined) {
      A.call(this);
    }
    let Q = new qV(wV.ConnectionClosed, "Connection closed");
    for (let Z of B.values()) {
      Z(Q);
    }
  }
  _onerror(A) {
    var B;
    if ((B = this.onerror) !== null && B !== undefined) {
      B.call(this, A);
    }
  }
  _onnotification(A) {
    let Q = this._notificationHandlers.get(A.method) ?? this.fallbackNotificationHandler;
    if (Q === undefined) {
      return;
    }
    Promise.resolve().then(() => Q(A)).catch(Z => this._onerror(new Error(`Uncaught error in notification handler: ${Z}`)));
  }
  _onrequest(A, B) {
    let G = this._requestHandlers.get(A.method) ?? this.fallbackRequestHandler;
    let Y = this._transport;
    if (G === undefined) {
      if (Y !== null && Y !== undefined) {
        Y.send({
          jsonrpc: "2.0",
          id: A.id,
          error: {
            code: wV.MethodNotFound,
            message: "Method not found"
          }
        }).catch(J => this._onerror(new Error(`Failed to send an error response: ${J}`)));
      }
      return;
    }
    let I = new AbortController();
    this._requestHandlerAbortControllers.set(A.id, I);
    let W = {
      signal: I.signal,
      sessionId: Y?.sessionId,
      _meta: A.params?._meta,
      sendNotification: J => this.notification(J, {
        relatedRequestId: A.id
      }),
      sendRequest: (J, X, F) => this.request(J, X, {
        ...F,
        relatedRequestId: A.id
      }),
      authInfo: B?.authInfo,
      requestId: A.id,
      requestInfo: B?.requestInfo
    };
    Promise.resolve().then(() => G(A, W)).then(J => {
      if (I.signal.aborted) {
        return;
      }
      if (Y === null || Y === undefined) {
        return undefined;
      } else {
        return Y.send({
          result: J,
          jsonrpc: "2.0",
          id: A.id
        });
      }
    }, J => {
      if (I.signal.aborted) {
        return;
      }
      if (Y === null || Y === undefined) {
        return undefined;
      } else {
        return Y.send({
          jsonrpc: "2.0",
          id: A.id,
          error: {
            code: Number.isSafeInteger(J.code) ? J.code : wV.InternalError,
            message: J.message ?? "Internal error"
          }
        });
      }
    }).catch(J => this._onerror(new Error(`Failed to send response: ${J}`))).finally(() => {
      this._requestHandlerAbortControllers.delete(A.id);
    });
  }
  _onprogress(A) {
    let {
      progressToken: B,
      ...Q
    } = A.params;
    let Z = Number(B);
    let G = this._progressHandlers.get(Z);
    if (!G) {
      this._onerror(new Error(`Received a progress notification for an unknown token: ${JSON.stringify(A)}`));
      return;
    }
    let Y = this._responseHandlers.get(Z);
    let I = this._timeoutInfo.get(Z);
    if (I && Y && I.resetTimeoutOnProgress) {
      try {
        this._resetTimeout(Z);
      } catch (W) {
        Y(W);
        return;
      }
    }
    G(Q);
  }
  _onresponse(A) {
    let B = Number(A.id);
    let Q = this._responseHandlers.get(B);
    if (Q === undefined) {
      this._onerror(new Error(`Received a response for an unknown message ID: ${JSON.stringify(A)}`));
      return;
    }
    this._responseHandlers.delete(B);
    this._progressHandlers.delete(B);
    this._cleanupTimeout(B);
    if (MZ1(A)) {
      Q(A);
    } else {
      let Z = new qV(A.error.code, A.error.message, A.error.data);
      Q(Z);
    }
  }
  get transport() {
    return this._transport;
  }
  async close() {
    var A;
    await ((A = this._transport) === null || A === undefined ? undefined : A.close());
  }
  request(A, B, Q) {
    let {
      relatedRequestId: Z,
      resumptionToken: G,
      onresumptiontoken: Y
    } = Q ?? {};
    return new Promise((I, W) => {
      var X;
      var V;
      if (!this._transport) {
        W(new Error("Not connected"));
        return;
      }
      if (this._options?.enforceStrictCapabilities === true) {
        this.assertCapabilityForMethod(A.method);
      }
      if ((X = Q?.signal) !== null && X !== undefined) {
        X.throwIfAborted();
      }
      let z = this._requestMessageId++;
      let D = {
        ...A,
        jsonrpc: "2.0",
        id: z
      };
      if (Q?.onprogress) {
        this._progressHandlers.set(z, Q.onprogress);
        D.params = {
          ...A.params,
          _meta: {
            ...(A.params?._meta || {}),
            progressToken: z
          }
        };
      }
      let C = N => {
        var T;
        this._responseHandlers.delete(z);
        this._progressHandlers.delete(z);
        this._cleanupTimeout(z);
        if ((T = this._transport) !== null && T !== undefined) {
          T.send({
            jsonrpc: "2.0",
            method: "notifications/cancelled",
            params: {
              requestId: z,
              reason: String(N)
            }
          }, {
            relatedRequestId: Z,
            resumptionToken: G,
            onresumptiontoken: Y
          }).catch(M => this._onerror(new Error(`Failed to send cancellation: ${M}`)));
        }
        W(N);
      };
      this._responseHandlers.set(z, N => {
        if (Q?.signal?.aborted) {
          return;
        }
        if (N instanceof Error) {
          return W(N);
        }
        try {
          let M = B.parse(N.result);
          I(M);
        } catch (M) {
          W(M);
        }
      });
      if ((V = Q?.signal) !== null && V !== undefined) {
        V.addEventListener("abort", () => {
          C(Q?.signal?.reason);
        });
      }
      let w = Q?.timeout ?? yy6;
      let L = () => C(new qV(wV.RequestTimeout, "Request timed out", {
        timeout: w
      }));
      this._setupTimeout(z, w, Q?.maxTotalTimeout, L, Q?.resetTimeoutOnProgress ?? false);
      this._transport.send(D, {
        relatedRequestId: Z,
        resumptionToken: G,
        onresumptiontoken: Y
      }).catch(N => {
        this._cleanupTimeout(z);
        W(N);
      });
    });
  }
  async notification(A, B) {
    if (!this._transport) {
      throw new Error("Not connected");
    }
    this.assertNotificationCapability(A.method);
    if ((this._options?.debouncedNotificationMethods ?? []).includes(A.method) && !A.params && !B?.relatedRequestId) {
      if (this._pendingDebouncedNotifications.has(A.method)) {
        return;
      }
      this._pendingDebouncedNotifications.add(A.method);
      Promise.resolve().then(() => {
        var W;
        this._pendingDebouncedNotifications.delete(A.method);
        if (!this._transport) {
          return;
        }
        let J = {
          ...A,
          jsonrpc: "2.0"
        };
        if ((W = this._transport) !== null && W !== undefined) {
          W.send(J, B).catch(X => this._onerror(X));
        }
      });
      return;
    }
    let I = {
      ...A,
      jsonrpc: "2.0"
    };
    await this._transport.send(I, B);
  }
  setRequestHandler(A, B) {
    let Q = A.shape.method.value;
    this.assertRequestHandlerCapability(Q);
    this._requestHandlers.set(Q, (Z, G) => {
      return Promise.resolve(B(A.parse(Z), G));
    });
  }
  removeRequestHandler(A) {
    this._requestHandlers.delete(A);
  }
  assertCanSetRequestHandler(A) {
    if (this._requestHandlers.has(A)) {
      throw new Error(`A request handler for ${A} already exists, which would be overridden`);
    }
  }
  setNotificationHandler(A, B) {
    this._notificationHandlers.set(A.shape.method.value, Q => Promise.resolve(B(A.parse(Q))));
  }
  removeNotificationHandler(A) {
    this._notificationHandlers.delete(A);
  }
}