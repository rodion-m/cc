async complete(A, B) {
    return this.request({
      method: "completion/complete",
      params: A
    }, fz0, B);
  }