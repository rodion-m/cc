async listRoots(A, B) {
    return this.request({
      method: "roots/list",
      params: A
    }, gz0, B);
  }