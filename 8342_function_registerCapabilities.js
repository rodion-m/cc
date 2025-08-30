registerCapabilities(A) {
    if (this.transport) {
      throw new Error("Cannot register capabilities after connecting to transport");
    }
    this._capabilities = my1(this._capabilities, A);
  }