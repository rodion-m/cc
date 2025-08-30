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