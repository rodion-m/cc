class bS1 extends XV {
  static fromSSEResponse(A, B, Q) {
    let Z = false;
    let G = Q ? fc2(Q) : console;
    async function* Y() {
      if (!A.body) {
        B.abort();
        throw new LQ("Attempted to iterate over a response with no body");
      }
      let W = _c2(A.body);
      let J = kc2(W, LK6());
      for await (let X of J) {
        if (X.chunk && X.chunk.bytes) {
          yield {
            event: "chunk",
            data: MF0(X.chunk.bytes),
            raw: []
          };
        } else if (X.internalServerException) {
          yield {
            event: "error",
            data: "InternalServerException",
            raw: []
          };
        } else if (X.modelStreamErrorException) {
          yield {
            event: "error",
            data: "ModelStreamErrorException",
            raw: []
          };
        } else if (X.validationException) {
          yield {
            event: "error",
            data: "ValidationException",
            raw: []
          };
        } else if (X.throttlingException) {
          yield {
            event: "error",
            data: "ThrottlingException",
            raw: []
          };
        }
      }
    }
    async function* I() {
      if (Z) {
        throw new Error("Cannot iterate over a consumed stream, use `.tee()` to split the stream.");
      }
      Z = true;
      let W = false;
      try {
        for await (let J of Y()) {
          if (J.event === "chunk") {
            try {
              yield JSON.parse(J.data);
            } catch (X) {
              G.error("Could not parse message into JSON:", J.data);
              G.error("From chunk:", J.raw);
              throw X;
            }
          }
          if (J.event === "error") {
            let X = J.data;
            let F = xc2(X);
            let V = F ? undefined : X;
            throw F4.generate(undefined, F, V, A.headers);
          }
        }
        W = true;
      } catch (J) {
        if (MK6(J)) {
          return;
        }
        throw J;
      } finally {
        if (!W) {
          B.abort();
        }
      }
    }
    return new bS1(I, B);
  }
}