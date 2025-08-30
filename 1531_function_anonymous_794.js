rHA => {
  Object.defineProperty(rHA, "__esModule", {
    value: true
  });
  rHA.ByteArrayCollector = undefined;
  class sHA {
    constructor(A) {
      this.allocByteArray = A;
      this.byteLength = 0;
      this.byteArrays = [];
    }
    push(A) {
      this.byteArrays.push(A);
      this.byteLength += A.byteLength;
    }
    flush() {
      if (this.byteArrays.length === 1) {
        let Q = this.byteArrays[0];
        this.reset();
        return Q;
      }
      let A = this.allocByteArray(this.byteLength);
      let B = 0;
      for (let Q = 0; Q < this.byteArrays.length; ++Q) {
        let Z = this.byteArrays[Q];
        A.set(Z, B);
        B += Z.byteLength;
      }
      this.reset();
      return A;
    }
    reset() {
      this.byteArrays = [];
      this.byteLength = 0;
    }
  }
  rHA.ByteArrayCollector = sHA;
}