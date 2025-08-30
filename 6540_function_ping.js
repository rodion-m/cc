async ping(A) {
    return this.request({
      method: "ping"
    }, gP, A);
  }