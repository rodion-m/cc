close() {
    this.transport.close();
    this.inputStream.end();
  }