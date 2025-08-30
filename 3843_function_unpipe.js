unpipe() {
    this.src.removeListener("error", this.proxyErrors);
    super.unpipe();
  }