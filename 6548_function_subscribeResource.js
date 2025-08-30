async subscribeResource(A, B) {
    return this.request({
      method: "resources/subscribe",
      params: A
    }, gP, B);
  }