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