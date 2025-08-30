async createMessage(A, B) {
    return this.request({
      method: "sampling/createMessage",
      params: A
    }, vz0, B);
  }