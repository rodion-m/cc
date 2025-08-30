class G6B {
    startSpan(A, B, Q = CU0.active()) {
      if (Boolean(B?.root)) {
        return new DU0.NonRecordingSpan();
      }
      let G = Q && Z6B.getSpanContext(Q);
      if (bh6(G) && vh6.isSpanContextValid(G)) {
        return new DU0.NonRecordingSpan(G);
      } else {
        return new DU0.NonRecordingSpan();
      }
    }
    startActiveSpan(A, B, Q, Z) {
      let G;
      let Y;
      let I;
      if (arguments.length < 2) {
        return;
      } else if (arguments.length === 2) {
        I = B;
      } else if (arguments.length === 3) {
        G = B;
        I = Q;
      } else {
        G = B;
        Y = Q;
        I = Z;
      }
      let W = Y ?? CU0.active();
      let J = this.startSpan(A, G, W);
      let X = Z6B.setSpan(W, J);
      return CU0.with(X, I, undefined, J);
    }
  }