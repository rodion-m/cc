async readResource(A, B) {
    return this.request({
      method: "resources/read",
      params: A
    }, RZ1, B);
  }