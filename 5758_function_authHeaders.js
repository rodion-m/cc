async authHeaders(A) {
    return I8([await this.apiKeyAuth(A), await this.bearerAuth(A)]);
  }