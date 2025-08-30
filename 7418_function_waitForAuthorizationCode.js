async waitForAuthorizationCode(A, B) {
    return new Promise((Q, Z) => {
      this.manualAuthCodeResolver = Q;
      this.authCodeListener?.waitForAuthorization(A, B).then(G => {
        this.manualAuthCodeResolver = null;
        Q(G);
      }).catch(G => {
        this.manualAuthCodeResolver = null;
        Z(G);
      });
    });
  }