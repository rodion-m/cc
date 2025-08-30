toArray() {
    if (this.size === 0) {
      return [];
    }
    let A = [];
    let B = this.size < this.capacity ? 0 : this.head;
    for (let Q = 0; Q < this.size; Q++) {
      let Z = (B + Q) % this.capacity;
      A.push(this.buffer[Z]);
    }
    return A;
  }