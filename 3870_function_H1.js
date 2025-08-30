[_H1]() {
    if (this[mX]) {
      this[LW] -= 1;
    } else {
      this[LW] -= this[NW][0].length;
    }
    return this[NW].shift();
  }