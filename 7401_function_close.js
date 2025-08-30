close() {
    if (this.pendingResponse) {
      this.handleErrorRedirect();
    }
    if (this.localServer) {
      this.localServer.removeAllListeners();
      this.localServer.close();
    }
  }