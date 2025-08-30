async listTools(A, B) {
    let Q = await this.request({
      method: "tools/list",
      params: A
    }, PZ1, B);
    this.cacheToolOutputSchemas(Q.tools);
    return Q;
  }