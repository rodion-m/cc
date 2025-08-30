_read(A) {
    let B = this[im1];
    if (B.onReadCallback) {
      B.onReadCallback();
    }
    return super._read(A);
  }