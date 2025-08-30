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