async ping() {
    return this.request({
      method: "ping"
    }, gP);
  }