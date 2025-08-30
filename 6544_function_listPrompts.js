async listPrompts(A, B) {
    return this.request({
      method: "prompts/list",
      params: A
    }, TZ1, B);
  }