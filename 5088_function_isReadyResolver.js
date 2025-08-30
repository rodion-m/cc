isReadyResolver() {
    if (this.ready) {
      return Promise.resolve();
    } else {
      return null;
    }
  }