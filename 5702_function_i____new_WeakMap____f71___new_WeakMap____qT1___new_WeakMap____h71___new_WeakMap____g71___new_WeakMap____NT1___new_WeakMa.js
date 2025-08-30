[(i_ = new WeakMap(), f71 = new WeakMap(), qT1 = new WeakMap(), h71 = new WeakMap(), g71 = new WeakMap(), NT1 = new WeakMap(), u71 = new WeakMap(), zP = new WeakMap(), m71 = new WeakMap(), LT1 = new WeakMap(), MT1 = new WeakMap(), At = new WeakMap(), OT1 = new WeakMap(), RT1 = new WeakMap(), TT1 = new WeakMap(), MU = new WeakSet(), GJ0 = function A() {
    if (this.receivedMessages.length === 0) {
      throw new LQ("stream ended without producing a Message with role=assistant");
    }
    return this.receivedMessages.at(-1);
  }, yy2 = function A() {
    if (this.receivedMessages.length === 0) {
      throw new LQ("stream ended without producing a Message with role=assistant");
    }
    let B = this.receivedMessages.at(-1).content.filter(Q => Q.type === "text").map(Q => Q.text);
    if (B.length === 0) {
      throw new LQ("stream ended without producing a content block with type=text");
    }
    return B.join(" ");
  }, YJ0 = function A() {
    if (this.ended) {
      return;
    }
    eQ(this, i_, undefined, "f");
  }, IJ0 = function A(B) {
    if (this.ended) {
      return;
    }
    let Q = kA(this, MU, "m", ky2).call(this, B);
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
                if (xy2(Z) && Z.input) {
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
              vy2(B.delta);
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
          eQ(this, i_, Q, "f");
          break;
        }
      case "content_block_start":
      case "message_delta":
        break;
    }
  }, WJ0 = function A() {
    if (this.ended) {
      throw new LQ("stream has ended, this shouldn't happen");
    }
    let B = kA(this, i_, "f");
    if (!B) {
      throw new LQ("request ended without sending any chunks");
    }
    eQ(this, i_, undefined, "f");
    return B;
  }, ky2 = function A(B) {
    let Q = kA(this, i_, "f");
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
        Q.container = B.delta.container;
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
        Q.content.push(B.content_block);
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
                if (Z && xy2(Z)) {
                  let G = Z[_y2] || "";
                  G += B.delta.partial_json;
                  let Y = {
                    ...Z
                  };
                  Object.defineProperty(Y, _y2, {
                    value: G,
                    enumerable: false,
                    writable: true
                  });
                  if (G) {
                    try {
                      Y.input = wT1(G);
                    } catch (I) {
                      let W = new LQ(`Unable to parse tool parameter JSON from model. Please retry your request or adjust your prompt. Error: ${I}. JSON: ${G}`);
                      kA(this, TT1, "f").call(this, W);
                    }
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
              vy2(B.delta);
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