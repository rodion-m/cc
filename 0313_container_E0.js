class $E0 {
    _recordMinMax;
    _boundaries;
    constructor(A, B = true) {
      this._recordMinMax = B;
      if (A == null) {
        throw new Error("ExplicitBucketHistogramAggregation should be created with explicit boundaries, if a single bucket histogram is required, please pass an empty array");
      }
      A = A.concat();
      A = A.sort((G, Y) => G - Y);
      let Q = A.lastIndexOf(-Infinity);
      let Z = A.indexOf(Infinity);
      if (Z === -1) {
        Z = undefined;
      }
      this._boundaries = A.slice(Q + 1, Z);
    }
    createAggregator(A) {
      return new Pm.HistogramAggregator(this._boundaries, this._recordMinMax);
    }
  }