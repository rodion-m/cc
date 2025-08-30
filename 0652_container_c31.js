class c31 {
  capacity;
  buffer;
  head = 0;
  size = 0;
  constructor(A) {
    this.capacity = A;
    this.buffer = new Array(A);
  }
  add(A) {
    this.buffer[this.head] = A;
    this.head = (this.head + 1) % this.capacity;
    if (this.size < this.capacity) {
      this.size++;
    }
  }
  addAll(A) {
    for (let B of A) {
      this.add(B);
    }
  }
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
  clear() {
    this.head = 0;
    this.size = 0;
  }
  length() {
    return this.size;
  }
}