[G8A]() {
    if (this[Ny]) {
      return false;
    }
    this[Ny] = true;
    this.readable = false;
    if (this[KN]) {
      UQ1(() => this[us1]());
      return true;
    } else {
      return this[us1]();
    }
  }