getAPIList(A, B, Q) {
    return this.requestAPIList(B, {
      method: "get",
      path: A,
      ...Q
    });
  }