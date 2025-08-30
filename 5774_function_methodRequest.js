methodRequest(A, B, Q) {
    return this.request(Promise.resolve(Q).then(Z => {
      return {
        method: A,
        path: B,
        ...Z
      };
    }));
  }