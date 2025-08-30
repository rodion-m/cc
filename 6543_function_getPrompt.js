async getPrompt(A, B) {
    return this.request({
      method: "prompts/get",
      params: A
    }, kz0, B);
  }