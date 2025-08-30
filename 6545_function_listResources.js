async listResources(A, B) {
    return this.request({
      method: "resources/list",
      params: A
    }, Bm, B);
  }