class XV {
  constructor(A, B, Q) {
    this.iterator = A;
    y71.set(this, undefined);
    this.controller = B;
    eQ(this, y71, Q, "f");
  }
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
  static fromReadableStream(A, B, Q) {
    let Z = false;
    async function* G() {
      let I = new p_();
      let W = P71(A);
      for await (let J of W) {
        for (let X of I.decode(J)) {
          yield X;
        }
      }
      for (let J of I.flush()) {
        yield J;
      }
    }
    async function* Y() {
      if (Z) {
        throw new LQ("Cannot iterate over a consumed stream, use `.tee()` to split the stream.");
      }
      Z = true;
      let I = false;
      try {
        for await (let W of G()) {
          if (I) {
            continue;
          }
          if (W) {
            yield JSON.parse(W);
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
  [(y71 = new WeakMap(), Symbol.asyncIterator)]() {
    return this.iterator();
  }
  tee() {
    let A = [];
    let B = [];
    let Q = this.iterator();
    let Z = G => {
      return {
        next: () => {
          if (G.length === 0) {
            let Y = Q.next();
            A.push(Y);
            B.push(Y);
          }
          return G.shift();
        }
      };
    };
    return [new XV(() => Z(A), this.controller, kA(this, y71, "f")), new XV(() => Z(B), this.controller, kA(this, y71, "f"))];
  }
  toReadableStream() {
    let A = this;
    let B;
    return rW0({
      async start() {
        B = A[Symbol.asyncIterator]();
      },
      async pull(Q) {
        try {
          let {
            value: Z,
            done: G
          } = await B.next();
          if (G) {
            return Q.close();
          }
          let Y = S71(`${JSON.stringify(Z)}
`);
          Q.enqueue(Y);
        } catch (Z) {
          Q.error(Z);
        }
      },
      async cancel() {
        await B.return?.();
      }
    });
  }
}