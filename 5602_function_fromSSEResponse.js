static fromSSEResponse(A, B, Q) {
    let Z = false;
    let G = Q ? fW(Q) : console;
    async function* Y() {
      if (Z) {
        throw new LQ("Cannot iterate over a consumed stream, use `.tee()` to split the stream.");
      }
      Z = true;
      let I = false;
      try {
        for await (let W of bQ6(A, B)) {
          if (W.event === "completion") {
            try {
              yield JSON.parse(W.data);
            } catch (J) {
              G.error("Could not parse message into JSON:", W.data);
              G.error("From chunk:", W.raw);
              throw J;
            }
          }
          if (W.event === "message_start" || W.event === "message_delta" || W.event === "message_stop" || W.event === "content_block_start" || W.event === "content_block_delta" || W.event === "content_block_stop") {
            try {
              yield JSON.parse(W.data);
            } catch (J) {
              G.error("Could not parse message into JSON:", W.data);
              G.error("From chunk:", W.raw);
              throw J;
            }
          }
          if (W.event === "ping") {
            continue;
          }
          if (W.event === "error") {
            throw new F4(undefined, KT1(W.data) ?? W.data, undefined, A.headers);
          }
        }
        I = true;
      } catch (W) {
        if (VP(W)) {
          return;
        }
        throw W;
      } finally {
        if (!I) {
          B.abort();
        }
      }
    }
    return new XV(Y, B, Q);
  }