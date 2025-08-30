async unsubscribeResource(A, B) {
    return this.request({
      method: "resources/unsubscribe",
      params: A
    }, gP, B);
  }