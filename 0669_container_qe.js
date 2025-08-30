class qe extends EventTarget {
  constructor(A, B) {
    super();
    nI(this, Pw);
    this.CONNECTING = 0;
    this.OPEN = 1;
    this.CLOSED = 2;
    nI(this, WH);
    nI(this, Gm);
    nI(this, Ce);
    nI(this, Fk1);
    nI(this, Vk1);
    nI(this, xZ1);
    nI(this, $e);
    nI(this, vZ1, null);
    nI(this, vx);
    nI(this, Ue);
    nI(this, we, null);
    nI(this, Ee, null);
    nI(this, kZ1, null);
    nI(this, UD0, async G => {
      var Y;
      z6(this, Ue).reset();
      let {
        body: I,
        redirected: W,
        status: J,
        headers: X
      } = G;
      if (J === 204) {
        uP(this, Pw, _Z1).call(this, "Server sent HTTP 204, not reconnecting", 204);
        this.close();
        return;
      }
      if (W) {
        LZ(this, Ce, new URL(G.url));
      } else {
        LZ(this, Ce, undefined);
      }
      if (J !== 200) {
        uP(this, Pw, _Z1).call(this, `Non-200 status code (${J})`, J);
        return;
      }
      if (!(X.get("content-type") || "").startsWith("text/event-stream")) {
        uP(this, Pw, _Z1).call(this, "Invalid content type, expected \"text/event-stream\"", J);
        return;
      }
      if (z6(this, WH) === this.CLOSED) {
        return;
      }
      LZ(this, WH, this.OPEN);
      let F = new Event("open");
      if ((Y = z6(this, kZ1)) != null) {
        Y.call(this, F);
      }
      this.dispatchEvent(F);
      if (typeof I != "object" || !I || !("getReader" in I)) {
        uP(this, Pw, _Z1).call(this, "Invalid response body, expected a web ReadableStream", J);
        this.close();
        return;
      }
      let V = new TextDecoder();
      let K = I.getReader();
      let H = true;
      do {
        let {
          done: z,
          value: D
        } = await K.read();
        if (D) {
          z6(this, Ue).feed(V.decode(D, {
            stream: !z
          }));
        }
        if (z) {
          H = false;
          z6(this, Ue).reset();
          uP(this, Pw, qD0).call(this);
        }
      } while (H);
    });
    nI(this, ED0, G => {
      LZ(this, vx, undefined);
      if (G.name !== "AbortError" && G.type !== "aborted") {
        uP(this, Pw, qD0).call(this, DD0(G));
      }
    });
    nI(this, $D0, G => {
      if (typeof G.id == "string") {
        LZ(this, vZ1, G.id);
      }
      let Y = new MessageEvent(G.event || "message", {
        data: G.data,
        origin: z6(this, Ce) ? z6(this, Ce).origin : z6(this, Gm).origin,
        lastEventId: G.id || ""
      });
      if (z6(this, Ee) && (!G.event || G.event === "message")) {
        z6(this, Ee).call(this, Y);
      }
      this.dispatchEvent(Y);
    });
    nI(this, wD0, G => {
      LZ(this, xZ1, G);
    });
    nI(this, ND0, () => {
      LZ(this, $e, undefined);
      if (z6(this, WH) === this.CONNECTING) {
        uP(this, Pw, CD0).call(this);
      }
    });
    try {
      if (A instanceof URL) {
        LZ(this, Gm, A);
      } else if (typeof A == "string") {
        LZ(this, Gm, new URL(A, U_6()));
      } else {
        throw new Error("Invalid URL");
      }
    } catch {
      throw C_6("An invalid or illegal string was specified");
    }
    LZ(this, Ue, Xk1({
      onEvent: z6(this, $D0),
      onRetry: z6(this, wD0)
    }));
    LZ(this, WH, this.CONNECTING);
    LZ(this, xZ1, 3000);
    LZ(this, Vk1, (B == null ? undefined : B.fetch) ?? globalThis.fetch);
    LZ(this, Fk1, (B == null ? undefined : B.withCredentials) ?? false);
    uP(this, Pw, CD0).call(this);
  }
  get readyState() {
    return z6(this, WH);
  }
  get url() {
    return z6(this, Gm).href;
  }
  get withCredentials() {
    return z6(this, Fk1);
  }
  get onerror() {
    return z6(this, we);
  }
  set onerror(A) {
    LZ(this, we, A);
  }
  get onmessage() {
    return z6(this, Ee);
  }
  set onmessage(A) {
    LZ(this, Ee, A);
  }
  get onopen() {
    return z6(this, kZ1);
  }
  set onopen(A) {
    LZ(this, kZ1, A);
  }
  addEventListener(A, B, Q) {
    let Z = B;
    super.addEventListener(A, Z, Q);
  }
  removeEventListener(A, B, Q) {
    let Z = B;
    super.removeEventListener(A, Z, Q);
  }
  close() {
    if (z6(this, $e)) {
      clearTimeout(z6(this, $e));
    }
    if (z6(this, WH) !== this.CLOSED) {
      if (z6(this, vx)) {
        z6(this, vx).abort();
      }
      LZ(this, WH, this.CLOSED);
      LZ(this, vx, undefined);
    }
  }
}