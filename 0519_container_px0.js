class px0 extends eQQ.Transform {
  __transform(A, B, Q) {
    this.push(A);
    Q();
  }
  _transform(A, B, Q) {
    if (A.length !== 0) {
      this._transform = this.__transform;
      if (A[0] !== 120) {
        let Z = Buffer.alloc(2);
        Z[0] = 120;
        Z[1] = 156;
        this.push(Z, B);
      }
    }
    this.__transform(A, B, Q);
  }
}