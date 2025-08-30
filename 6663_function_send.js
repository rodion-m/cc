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