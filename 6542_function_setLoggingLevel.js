async setLoggingLevel(A, B) {
    return this.request({
      method: "logging/setLevel",
      params: {
        level: A
      }
    }, gP, B);
  }