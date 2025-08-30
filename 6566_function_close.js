async close() {
    this._abortController.abort();
    this._process = undefined;
    this._readBuffer.clear();
  }