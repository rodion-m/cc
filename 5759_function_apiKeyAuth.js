async apiKeyAuth(A) {
    if (this.apiKey == null) {
      return;
    }
    return I8([{
      "X-Api-Key": this.apiKey
    }]);
  }