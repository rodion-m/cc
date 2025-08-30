cleanup() {
    this.authCodeListener?.close();
    this.manualAuthCodeResolver = null;
  }