requestAPIList(A, B) {
    let Q = this.makeRequest(B, null, undefined);
    return new ET1(this, Q, A);
  }