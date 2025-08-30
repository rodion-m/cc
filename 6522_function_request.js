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