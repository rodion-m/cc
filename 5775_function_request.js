request(A, B = null) {
    return new Tu(this, this.makeRequest(A, B, undefined));
  }