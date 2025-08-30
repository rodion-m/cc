getRecent(A) {
    let B = [];
    let Q = this.size < this.capacity ? 0 : this.head;
    let Z = Math.min(A, this.size);
    for (let G = 0; G < Z; G++) {
      let Y = (Q + this.size - Z + G) % this.capacity;
      B.push(this.buffer[Y]);
    }
    return B;
  }