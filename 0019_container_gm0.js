class gm0 {
    constructor(A = 1000) {
      this._maxlen = A;
      this.spans = [];
    }
    add(A) {
      if (this.spans.length > this._maxlen) {
        A.spanRecorder = undefined;
      } else {
        this.spans.push(A);
      }
    }
  }