async withResponse() {
    let [A, B] = await Promise.all([this.parse(), this.asResponse()]);
    return {
      data: A,
      response: B,
      request_id: B.headers.get("request-id")
    };
  }