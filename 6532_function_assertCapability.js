assertCapability(A, B) {
    if (!this._serverCapabilities?.[A]) {
      throw new Error(`Server does not support ${A} (required for ${B})`);
    }
  }