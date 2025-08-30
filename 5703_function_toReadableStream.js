toReadableStream() {
    return new XV(this[Symbol.asyncIterator].bind(this), this.controller).toReadableStream();
  }