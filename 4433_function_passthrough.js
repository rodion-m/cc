passthrough() {
    return new mZ({
      ...this._def,
      unknownKeys: "passthrough"
    });
  }