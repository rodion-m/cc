toResponseObject() {
    let A = {
      error: this.errorCode,
      error_description: this.message
    };
    if (this.errorUri) {
      A.error_uri = this.errorUri;
    }
    return A;
  }