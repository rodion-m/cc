_onerror(A) {
    var B;
    if ((B = this.onerror) !== null && B !== undefined) {
      B.call(this, A);
    }
  }