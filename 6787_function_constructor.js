constructor(A, B, Q = vv6, Z = false) {
    this.serverName = A;
    this.serverConfig = B;
    this.redirectUri = Q;
    this.handleRedirection = Z;
  }