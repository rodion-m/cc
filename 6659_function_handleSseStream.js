_handleSseStream(A, B, Q) {
    if (!A) {
      return;
    }
    let {
      onresumptiontoken: Z,
      replayMessageId: G
    } = B;
    let Y;
    (async () => {
      var W;
      var J;
      var X;
      var F;
      try {
        let V = A.pipeThrough(new TextDecoderStream()).pipeThrough(new jD0()).getReader();
        while (true) {
          let {
            value: K,
            done: H
          } = await V.read();
          if (H) {
            break;
          }
          if (K.id) {
            Y = K.id;
            if (Z !== null && Z !== undefined) {
              Z(K.id);
            }
          }
          if (!K.event || K.event === "message") {
            try {
              let z = $M.parse(JSON.parse(K.data));
              if (G !== undefined && MZ1(z)) {
                z.id = G;
              }
              if ((W = this.onmessage) !== null && W !== undefined) {
                W.call(this, z);
              }
            } catch (z) {
              if ((J = this.onerror) !== null && J !== undefined) {
                J.call(this, z);
              }
            }
          }
        }
      } catch (V) {
        if ((X = this.onerror) !== null && X !== undefined) {
          X.call(this, new Error(`SSE stream disconnected: ${V}`));
        }
        if (Q && this._abortController && !this._abortController.signal.aborted) {
          try {
            this._scheduleReconnection({
              resumptionToken: Y,
              onresumptiontoken: Z,
              replayMessageId: G
            }, 0);
          } catch (K) {
            if ((F = this.onerror) !== null && F !== undefined) {
              F.call(this, new Error(`Failed to reconnect: ${K instanceof Error ? K.message : String(K)}`));
            }
          }
        }
      }
    })();
  }