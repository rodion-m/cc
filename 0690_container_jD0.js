class jD0 extends TransformStream {
  constructor({
    onError: A,
    onRetry: B,
    onComment: Q
  } = {}) {
    let Z;
    super({
      start(G) {
        Z = Xk1({
          onEvent: Y => {
            G.enqueue(Y);
          },
          onError(Y) {
            if (A === "terminate") {
              G.error(Y);
            } else if (typeof A == "function") {
              A(Y);
            }
          },
          onRetry: B,
          onComment: Q
        });
      },
      transform(G) {
        Z.feed(G);
      }
    });
  }
}