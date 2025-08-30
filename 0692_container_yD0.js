class yD0 {
  constructor(A, B) {
    this._url = A;
    this._resourceMetadataUrl = undefined;
    this._requestInit = B?.requestInit;
    this._authProvider = B?.authProvider;
    this._fetch = B?.fetch;
    this._sessionId = B?.sessionId;
    this._reconnectionOptions = B?.reconnectionOptions ?? h_6;
  }
  async _authThenStart() {
    var A;
    if (!this._authProvider) {
      throw new tz("No auth provider");
    }
    let B;
    try {
      B = await Sw(this._authProvider, {
        serverUrl: this._url,
        resourceMetadataUrl: this._resourceMetadataUrl,
        fetchFn: this._fetch
      });
    } catch (Q) {
      if ((A = this.onerror) !== null && A !== undefined) {
        A.call(this, Q);
      }
      throw Q;
    }
    if (B !== "AUTHORIZED") {
      throw new tz();
    }
    return await this._startOrAuthSse({
      resumptionToken: undefined
    });
  }
  async _commonHeaders() {
    let B = {};
    if (this._authProvider) {
      let Z = await this._authProvider.tokens();
      if (Z) {
        B.Authorization = `Bearer ${Z.access_token}`;
      }
    }
    if (this._sessionId) {
      B["mcp-session-id"] = this._sessionId;
    }
    if (this._protocolVersion) {
      B["mcp-protocol-version"] = this._protocolVersion;
    }
    let Q = this._normalizeHeaders(this._requestInit?.headers);
    return new Headers({
      ...B,
      ...Q
    });
  }
  async _startOrAuthSse(A) {
    var Z;
    let {
      resumptionToken: G
    } = A;
    try {
      let Y = await this._commonHeaders();
      Y.set("Accept", "text/event-stream");
      if (G) {
        Y.set("last-event-id", G);
      }
      let I = await (this._fetch ?? fetch)(this._url, {
        method: "GET",
        headers: Y,
        signal: this._abortController?.signal
      });
      if (!I.ok) {
        if (I.status === 401 && this._authProvider) {
          return await this._authThenStart();
        }
        if (I.status === 405) {
          return;
        }
        throw new Tk1(I.status, `Failed to open SSE stream: ${I.statusText}`);
      }
      this._handleSseStream(I.body, A, true);
    } catch (Y) {
      if ((Z = this.onerror) !== null && Z !== undefined) {
        Z.call(this, Y);
      }
      throw Y;
    }
  }
  _getNextReconnectionDelay(A) {
    let B = this._reconnectionOptions.initialReconnectionDelay;
    let Q = this._reconnectionOptions.reconnectionDelayGrowFactor;
    let Z = this._reconnectionOptions.maxReconnectionDelay;
    return Math.min(B * Math.pow(Q, A), Z);
  }
  _normalizeHeaders(A) {
    if (!A) {
      return {};
    }
    if (A instanceof Headers) {
      return Object.fromEntries(A.entries());
    }
    if (Array.isArray(A)) {
      return Object.fromEntries(A);
    }
    return {
      ...A
    };
  }
  _scheduleReconnection(A, B = 0) {
    var Q;
    let Z = this._reconnectionOptions.maxRetries;
    if (Z > 0 && B >= Z) {
      if ((Q = this.onerror) !== null && Q !== undefined) {
        Q.call(this, new Error(`Maximum reconnection attempts (${Z}) exceeded.`));
      }
      return;
    }
    let G = this._getNextReconnectionDelay(B);
    setTimeout(() => {
      this._startOrAuthSse(A).catch(Y => {
        var I;
        if ((I = this.onerror) !== null && I !== undefined) {
          I.call(this, new Error(`Failed to reconnect SSE stream: ${Y instanceof Error ? Y.message : String(Y)}`));
        }
        this._scheduleReconnection(A, B + 1);
      });
    }, G);
  }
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
  async start() {
    if (this._abortController) {
      throw new Error("StreamableHTTPClientTransport already started! If using Client class, note that connect() calls start() automatically.");
    }
    this._abortController = new AbortController();
  }
  async finishAuth(A) {
    if (!this._authProvider) {
      throw new tz("No auth provider");
    }
    if ((await Sw(this._authProvider, {
      serverUrl: this._url,
      authorizationCode: A,
      resourceMetadataUrl: this._resourceMetadataUrl,
      fetchFn: this._fetch
    })) !== "AUTHORIZED") {
      throw new tz("Failed to authorize");
    }
  }
  async close() {
    var A;
    var B;
    if ((A = this._abortController) !== null && A !== undefined) {
      A.abort();
    }
    if ((B = this.onclose) !== null && B !== undefined) {
      B.call(this);
    }
  }
  async send(A, B) {
    var G;
    var Y;
    try {
      let {
        resumptionToken: I,
        onresumptiontoken: W
      } = B || {};
      if (I) {
        this._startOrAuthSse({
          resumptionToken: I,
          replayMessageId: xy1(A) ? A.id : undefined
        }).catch(D => {
          var C;
          if ((C = this.onerror) === null || C === undefined) {
            return undefined;
          } else {
            return C.call(this, D);
          }
        });
        return;
      }
      let J = await this._commonHeaders();
      J.set("content-type", "application/json");
      J.set("accept", "application/json, text/event-stream");
      let X = {
        ...this._requestInit,
        method: "POST",
        headers: J,
        body: JSON.stringify(A),
        signal: this._abortController?.signal
      };
      let F = await (this._fetch ?? fetch)(this._url, X);
      let V = F.headers.get("mcp-session-id");
      if (V) {
        this._sessionId = V;
      }
      if (!F.ok) {
        if (F.status === 401 && this._authProvider) {
          this._resourceMetadataUrl = bZ1(F);
          if ((await Sw(this._authProvider, {
            serverUrl: this._url,
            resourceMetadataUrl: this._resourceMetadataUrl,
            fetchFn: this._fetch
          })) !== "AUTHORIZED") {
            throw new tz();
          }
          return this.send(A);
        }
        let D = await F.text().catch(() => null);
        throw new Error(`Error POSTing to endpoint (HTTP ${F.status}): ${D}`);
      }
      if (F.status === 202) {
        if (O0B(A)) {
          this._startOrAuthSse({
            resumptionToken: undefined
          }).catch(D => {
            var C;
            if ((C = this.onerror) === null || C === undefined) {
              return undefined;
            } else {
              return C.call(this, D);
            }
          });
        }
        return;
      }
      let H = (Array.isArray(A) ? A : [A]).filter(D => "method" in D && "id" in D && D.id !== undefined).length > 0;
      let z = F.headers.get("content-type");
      if (H) {
        if (z === null || z === undefined ? undefined : z.includes("text/event-stream")) {
          this._handleSseStream(F.body, {
            onresumptiontoken: W
          }, false);
        } else if (z === null || z === undefined ? undefined : z.includes("application/json")) {
          let D = await F.json();
          let C = Array.isArray(D) ? D.map(w => $M.parse(w)) : [$M.parse(D)];
          for (let w of C) {
            if ((G = this.onmessage) !== null && G !== undefined) {
              G.call(this, w);
            }
          }
        } else {
          throw new Tk1(-1, `Unexpected content type: ${z}`);
        }
      }
    } catch (I) {
      if ((Y = this.onerror) !== null && Y !== undefined) {
        Y.call(this, I);
      }
      throw I;
    }
  }
  get sessionId() {
    return this._sessionId;
  }
  async terminateSession() {
    var Q;
    if (!this._sessionId) {
      return;
    }
    try {
      let Z = await this._commonHeaders();
      let G = {
        ...this._requestInit,
        method: "DELETE",
        headers: Z,
        signal: this._abortController?.signal
      };
      let Y = await (this._fetch ?? fetch)(this._url, G);
      if (!Y.ok && Y.status !== 405) {
        throw new Tk1(Y.status, `Failed to terminate session: ${Y.statusText}`);
      }
      this._sessionId = undefined;
    } catch (Z) {
      if ((Q = this.onerror) !== null && Q !== undefined) {
        Q.call(this, Z);
      }
      throw Z;
    }
  }
  setProtocolVersion(A) {
    this._protocolVersion = A;
  }
  get protocolVersion() {
    return this._protocolVersion;
  }
}