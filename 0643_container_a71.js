class a71 {
  constructor() {
    OU.add(this);
    this.messages = [];
    this.receivedMessages = [];
    a_.set(this, undefined);
    this.controller = new AbortController();
    c71.set(this, undefined);
    ST1.set(this, () => {});
    l71.set(this, () => {});
    p71.set(this, undefined);
    jT1.set(this, () => {});
    i71.set(this, () => {});
    DP.set(this, {});
    n71.set(this, false);
    yT1.set(this, false);
    kT1.set(this, false);
    Qt.set(this, false);
    _T1.set(this, undefined);
    xT1.set(this, undefined);
    XJ0.set(this, A => {
      eQ(this, yT1, true, "f");
      if (VP(A)) {
        A = new mI();
      }
      if (A instanceof mI) {
        eQ(this, kT1, true, "f");
        return this._emit("abort", A);
      }
      if (A instanceof LQ) {
        return this._emit("error", A);
      }
      if (A instanceof Error) {
        let B = new LQ(A.message);
        B.cause = A;
        return this._emit("error", B);
      }
      return this._emit("error", new LQ(String(A)));
    });
    eQ(this, c71, new Promise((A, B) => {
      eQ(this, ST1, A, "f");
      eQ(this, l71, B, "f");
    }), "f");
    eQ(this, p71, new Promise((A, B) => {
      eQ(this, jT1, A, "f");
      eQ(this, i71, B, "f");
    }), "f");
    kA(this, c71, "f").catch(() => {});
    kA(this, p71, "f").catch(() => {});
  }
  get response() {
    return kA(this, _T1, "f");
  }
  get request_id() {
    return kA(this, xT1, "f");
  }
  async withResponse() {
    let A = await kA(this, c71, "f");
    if (!A) {
      throw new Error("Could not resolve a `Response` object");
    }
    return {
      data: this,
      response: A,
      request_id: A.headers.get("request-id")
    };
  }
  static fromReadableStream(A) {
    let B = new a71();
    B._run(() => B._fromReadableStream(A));
    return B;
  }
  static createMessage(A, B, Q) {
    let Z = new a71();
    for (let G of B.messages) {
      Z._addMessageParam(G);
    }
    Z._run(() => Z._createMessage(A, {
      ...B,
      stream: true
    }, {
      ...Q,
      headers: {
        ...Q?.headers,
        "X-Stainless-Helper-Method": "stream"
      }
    }));
    return Z;
  }
  _run(A) {
    A().then(() => {
      this._emitFinal();
      this._emit("end");
    }, kA(this, XJ0, "f"));
  }
  _addMessageParam(A) {
    this.messages.push(A);
  }
  _addMessage(A, B = true) {
    this.receivedMessages.push(A);
    if (B) {
      this._emit("message", A);
    }
  }
  async _createMessage(A, B, Q) {
    let Z = Q?.signal;
    let G;
    if (Z) {
      if (Z.aborted) {
        this.controller.abort();
      }
      G = this.controller.abort.bind(this.controller);
      Z.addEventListener("abort", G);
    }
    try {
      kA(this, OU, "m", FJ0).call(this);
      let {
        response: Y,
        data: I
      } = await A.create({
        ...B,
        stream: true
      }, {
        ...Q,
        signal: this.controller.signal
      }).withResponse();
      this._connected(Y);
      for await (let W of I) {
        kA(this, OU, "m", VJ0).call(this, W);
      }
      if (I.controller.signal?.aborted) {
        throw new mI();
      }
      kA(this, OU, "m", KJ0).call(this);
    } finally {
      if (Z && G) {
        Z.removeEventListener("abort", G);
      }
    }
  }
  _connected(A) {
    if (this.ended) {
      return;
    }
    eQ(this, _T1, A, "f");
    eQ(this, xT1, A?.headers.get("request-id"), "f");
    kA(this, ST1, "f").call(this, A);
    this._emit("connect");
  }
  get ended() {
    return kA(this, n71, "f");
  }
  get errored() {
    return kA(this, yT1, "f");
  }
  get aborted() {
    return kA(this, kT1, "f");
  }
  abort() {
    this.controller.abort();
  }
  on(A, B) {
    (kA(this, DP, "f")[A] ||= []).push({
      listener: B
    });
    return this;
  }
  off(A, B) {
    let Q = kA(this, DP, "f")[A];
    if (!Q) {
      return this;
    }
    let Z = Q.findIndex(G => G.listener === B);
    if (Z >= 0) {
      Q.splice(Z, 1);
    }
    return this;
  }
  once(A, B) {
    (kA(this, DP, "f")[A] ||= []).push({
      listener: B,
      once: true
    });
    return this;
  }
  emitted(A) {
    return new Promise((B, Q) => {
      eQ(this, Qt, true, "f");
      if (A !== "error") {
        this.once("error", Q);
      }
      this.once(A, B);
    });
  }
  async done() {
    eQ(this, Qt, true, "f");
    await kA(this, p71, "f");
  }
  get currentMessage() {
    return kA(this, a_, "f");
  }
  async finalMessage() {
    await this.done();
    return kA(this, OU, "m", JJ0).call(this);
  }
  async finalText() {
    await this.done();
    return kA(this, OU, "m", fy2).call(this);
  }
  _emit(A, ...B) {
    if (kA(this, n71, "f")) {
      return;
    }
    if (A === "end") {
      eQ(this, n71, true, "f");
      kA(this, jT1, "f").call(this);
    }
    let Q = kA(this, DP, "f")[A];
    if (Q) {
      kA(this, DP, "f")[A] = Q.filter(Z => !Z.once);
      Q.forEach(({
        listener: Z
      }) => Z(...B));
    }
    if (A === "abort") {
      let Z = B[0];
      if (!kA(this, Qt, "f") && !Q?.length) {
        Promise.reject(Z);
      }
      kA(this, l71, "f").call(this, Z);
      kA(this, i71, "f").call(this, Z);
      this._emit("end");
      return;
    }
    if (A === "error") {
      let Z = B[0];
      if (!kA(this, Qt, "f") && !Q?.length) {
        Promise.reject(Z);
      }
      kA(this, l71, "f").call(this, Z);
      kA(this, i71, "f").call(this, Z);
      this._emit("end");
    }
  }
  _emitFinal() {
    if (this.receivedMessages.at(-1)) {
      this._emit("finalMessage", kA(this, OU, "m", JJ0).call(this));
    }
  }
  async _fromReadableStream(A, B) {
    let Q = B?.signal;
    let Z;
    if (Q) {
      if (Q.aborted) {
        this.controller.abort();
      }
      Z = this.controller.abort.bind(this.controller);
      Q.addEventListener("abort", Z);
    }
    try {
      kA(this, OU, "m", FJ0).call(this);
      this._connected(null);
      let G = XV.fromReadableStream(A, this.controller);
      for await (let Y of G) {
        kA(this, OU, "m", VJ0).call(this, Y);
      }
      if (G.controller.signal?.aborted) {
        throw new mI();
      }
      kA(this, OU, "m", KJ0).call(this);
    } finally {
      if (Q && Z) {
        Q.removeEventListener("abort", Z);
      }
    }
  }
  [(a_ = new WeakMap(), c71 = new WeakMap(), ST1 = new WeakMap(), l71 = new WeakMap(), p71 = new WeakMap(), jT1 = new WeakMap(), i71 = new WeakMap(), DP = new WeakMap(), n71 = new WeakMap(), yT1 = new WeakMap(), kT1 = new WeakMap(), Qt = new WeakMap(), _T1 = new WeakMap(), xT1 = new WeakMap(), XJ0 = new WeakMap(), OU = new WeakSet(), JJ0 = function A() {
    if (this.receivedMessages.length === 0) {
      throw new LQ("stream ended without producing a Message with role=assistant");
    }
    return this.receivedMessages.at(-1);
  }, fy2 = function A() {
    if (this.receivedMessages.length === 0) {
      throw new LQ("stream ended without producing a Message with role=assistant");
    }
    let B = this.receivedMessages.at(-1).content.filter(Q => Q.type === "text").map(Q => Q.text);
    if (B.length === 0) {
      throw new LQ("stream ended without producing a content block with type=text");
    }
    return B.join(" ");
  }, FJ0 = function A() {
    if (this.ended) {
      return;
    }
    eQ(this, a_, undefined, "f");
  }, VJ0 = function A(B) {
    if (this.ended) {
      return;
    }
    let Q = kA(this, OU, "m", hy2).call(this, B);
    this._emit("streamEvent", B, Q);
    switch (B.type) {
      case "content_block_delta":
        {
          let Z = Q.content.at(-1);
          switch (B.delta.type) {
            case "text_delta":
              {
                if (Z.type === "text") {
                  this._emit("text", B.delta.text, Z.text || "");
                }
                break;
              }
            case "citations_delta":
              {
                if (Z.type === "text") {
                  this._emit("citation", B.delta.citation, Z.citations ?? []);
                }
                break;
              }
            case "input_json_delta":
              {
                if (uy2(Z) && Z.input) {
                  this._emit("inputJson", B.delta.partial_json, Z.input);
                }
                break;
              }
            case "thinking_delta":
              {
                if (Z.type === "thinking") {
                  this._emit("thinking", B.delta.thinking, Z.thinking);
                }
                break;
              }
            case "signature_delta":
              {
                if (Z.type === "thinking") {
                  this._emit("signature", Z.signature);
                }
                break;
              }
            default:
              my2(B.delta);
          }
          break;
        }
      case "message_stop":
        {
          this._addMessageParam(Q);
          this._addMessage(Q, true);
          break;
        }
      case "content_block_stop":
        {
          this._emit("contentBlock", Q.content.at(-1));
          break;
        }
      case "message_start":
        {
          eQ(this, a_, Q, "f");
          break;
        }
      case "content_block_start":
      case "message_delta":
        break;
    }
  }, KJ0 = function A() {
    if (this.ended) {
      throw new LQ("stream has ended, this shouldn't happen");
    }
    let B = kA(this, a_, "f");
    if (!B) {
      throw new LQ("request ended without sending any chunks");
    }
    eQ(this, a_, undefined, "f");
    return B;
  }, hy2 = function A(B) {
    let Q = kA(this, a_, "f");
    if (B.type === "message_start") {
      if (Q) {
        throw new LQ(`Unexpected event order, got ${B.type} before receiving "message_stop"`);
      }
      return B.message;
    }
    if (!Q) {
      throw new LQ(`Unexpected event order, got ${B.type} before "message_start"`);
    }
    switch (B.type) {
      case "message_stop":
        return Q;
      case "message_delta":
        Q.stop_reason = B.delta.stop_reason;
        Q.stop_sequence = B.delta.stop_sequence;
        Q.usage.output_tokens = B.usage.output_tokens;
        if (B.usage.input_tokens != null) {
          Q.usage.input_tokens = B.usage.input_tokens;
        }
        if (B.usage.cache_creation_input_tokens != null) {
          Q.usage.cache_creation_input_tokens = B.usage.cache_creation_input_tokens;
        }
        if (B.usage.cache_read_input_tokens != null) {
          Q.usage.cache_read_input_tokens = B.usage.cache_read_input_tokens;
        }
        if (B.usage.server_tool_use != null) {
          Q.usage.server_tool_use = B.usage.server_tool_use;
        }
        return Q;
      case "content_block_start":
        Q.content.push({
          ...B.content_block
        });
        return Q;
      case "content_block_delta":
        {
          let Z = Q.content.at(B.index);
          switch (B.delta.type) {
            case "text_delta":
              {
                if (Z?.type === "text") {
                  Q.content[B.index] = {
                    ...Z,
                    text: (Z.text || "") + B.delta.text
                  };
                }
                break;
              }
            case "citations_delta":
              {
                if (Z?.type === "text") {
                  Q.content[B.index] = {
                    ...Z,
                    citations: [...(Z.citations ?? []), B.delta.citation]
                  };
                }
                break;
              }
            case "input_json_delta":
              {
                if (Z && uy2(Z)) {
                  let G = Z[gy2] || "";
                  G += B.delta.partial_json;
                  let Y = {
                    ...Z
                  };
                  Object.defineProperty(Y, gy2, {
                    value: G,
                    enumerable: false,
                    writable: true
                  });
                  if (G) {
                    Y.input = wT1(G);
                  }
                  Q.content[B.index] = Y;
                }
                break;
              }
            case "thinking_delta":
              {
                if (Z?.type === "thinking") {
                  Q.content[B.index] = {
                    ...Z,
                    thinking: Z.thinking + B.delta.thinking
                  };
                }
                break;
              }
            case "signature_delta":
              {
                if (Z?.type === "thinking") {
                  Q.content[B.index] = {
                    ...Z,
                    signature: B.delta.signature
                  };
                }
                break;
              }
            default:
              my2(B.delta);
          }
          return Q;
        }
      case "content_block_stop":
        return Q;
    }
  }, Symbol.asyncIterator)]() {
    let A = [];
    let B = [];
    let Q = false;
    this.on("streamEvent", Z => {
      let G = B.shift();
      if (G) {
        G.resolve(Z);
      } else {
        A.push(Z);
      }
    });
    this.on("end", () => {
      Q = true;
      for (let Z of B) {
        Z.resolve(undefined);
      }
      B.length = 0;
    });
    this.on("abort", Z => {
      Q = true;
      for (let G of B) {
        G.reject(Z);
      }
      B.length = 0;
    });
    this.on("error", Z => {
      Q = true;
      for (let G of B) {
        G.reject(Z);
      }
      B.length = 0;
    });
    return {
      next: async () => {
        if (!A.length) {
          if (Q) {
            return {
              value: undefined,
              done: true
            };
          }
          return new Promise((G, Y) => B.push({
            resolve: G,
            reject: Y
          })).then(G => G ? {
            value: G,
            done: false
          } : {
            value: undefined,
            done: true
          });
        }
        return {
          value: A.shift(),
          done: false
        };
      },
      return: async () => {
        this.abort();
        return {
          value: undefined,
          done: true
        };
      }
    };
  }
  toReadableStream() {
    return new XV(this[Symbol.asyncIterator].bind(this), this.controller).toReadableStream();
  }
}