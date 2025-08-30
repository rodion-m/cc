close() {
    if (z6(this, $e)) {
      clearTimeout(z6(this, $e));
    }
    if (z6(this, WH) !== this.CLOSED) {
      if (z6(this, vx)) {
        z6(this, vx).abort();
      }
      LZ(this, WH, this.CLOSED);
      LZ(this, vx, undefined);
    }
  }