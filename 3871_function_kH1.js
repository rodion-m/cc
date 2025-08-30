[kH1](A = false) {
    do ; while (this[Z8A](this[_H1]()) && this[NW].length);
    if (!A && !this[NW].length && !this[OR]) {
      this.emit("drain");
    }
  }