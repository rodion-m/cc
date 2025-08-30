async bearerAuth(A) {
    if (this.authToken == null) {
      return;
    }
    return I8([{
      Authorization: `Bearer ${this.authToken}`
    }]);
  }