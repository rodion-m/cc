async listResourceTemplates(A, B) {
    return this.request({
      method: "resources/templates/list",
      params: A
    }, Pz0, B);
  }