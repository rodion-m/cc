handleManualAuthCodeInput(A) {
    if (this.manualAuthCodeResolver) {
      this.manualAuthCodeResolver(A.authorizationCode);
      this.manualAuthCodeResolver = null;
      this.authCodeListener?.close();
    }
  }