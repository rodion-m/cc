i8B => {
  Object.defineProperty(i8B, "__esModule", {
    value: true
  });
  i8B.ExponentialHistogramAggregator = i8B.ExponentialHistogramAccumulation = undefined;
  var ru6 = ne();
  var DG1 = cx();
  var ou6 = F9();
  var c8B = $8B();
  var l8B = d8B();
  var tu6 = l_1();
  class re {
    low;
    high;
    static combine(A, B) {
      return new re(Math.min(A.low, B.low), Math.max(A.high, B.high));
    }
    constructor(A, B) {
      this.low = A;
      this.high = B;
    }
  }
  var eu6 = 20;
  var Am6 = 160;
  var AE0 = 2;
  class i_1 {
    startTime;
    _maxSize;
    _recordMinMax;
    _sum;
    _count;
    _zeroCount;
    _min;
    _max;
    _positive;
    _negative;
    _mapping;
    constructor(A = A, B = Am6, Q = true, Z = 0, G = 0, Y = 0, I = Number.POSITIVE_INFINITY, W = Number.NEGATIVE_INFINITY, J = new c8B.Buckets(), X = new c8B.Buckets(), F = l8B.getMapping(eu6)) {
      this.startTime = A;
      this._maxSize = B;
      this._recordMinMax = Q;
      this._sum = Z;
      this._count = G;
      this._zeroCount = Y;
      this._min = I;
      this._max = W;
      this._positive = J;
      this._negative = X;
      this._mapping = F;
      if (this._maxSize < AE0) {
        ou6.diag.warn(`Exponential Histogram Max Size set to ${this._maxSize},                 changing to the minimum size of: ${AE0}`);
        this._maxSize = AE0;
      }
    }
    record(A) {
      this.updateByIncrement(A, 1);
    }
    setStartTime(A) {
      this.startTime = A;
    }
    toPointValue() {
      return {
        hasMinMax: this._recordMinMax,
        min: this.min,
        max: this.max,
        sum: this.sum,
        positive: {
          offset: this.positive.offset,
          bucketCounts: this.positive.counts()
        },
        negative: {
          offset: this.negative.offset,
          bucketCounts: this.negative.counts()
        },
        count: this.count,
        scale: this.scale,
        zeroCount: this.zeroCount
      };
    }
    get sum() {
      return this._sum;
    }
    get min() {
      return this._min;
    }
    get max() {
      return this._max;
    }
    get count() {
      return this._count;
    }
    get zeroCount() {
      return this._zeroCount;
    }
    get scale() {
      if (this._count === this._zeroCount) {
        return 0;
      }
      return this._mapping.scale;
    }
    get positive() {
      return this._positive;
    }
    get negative() {
      return this._negative;
    }
    updateByIncrement(A, B) {
      if (Number.isNaN(A)) {
        return;
      }
      if (A > this._max) {
        this._max = A;
      }
      if (A < this._min) {
        this._min = A;
      }
      this._count += B;
      if (A === 0) {
        this._zeroCount += B;
        return;
      }
      this._sum += A * B;
      if (A > 0) {
        this._updateBuckets(this._positive, A, B);
      } else {
        this._updateBuckets(this._negative, -A, B);
      }
    }
    merge(A) {
      if (this._count === 0) {
        this._min = A.min;
        this._max = A.max;
      } else if (A.count !== 0) {
        if (A.min < this.min) {
          this._min = A.min;
        }
        if (A.max > this.max) {
          this._max = A.max;
        }
      }
      this.startTime = A.startTime;
      this._sum += A.sum;
      this._count += A.count;
      this._zeroCount += A.zeroCount;
      let B = this._minScale(A);
      this._downscale(this.scale - B);
      this._mergeBuckets(this.positive, A, A.positive, B);
      this._mergeBuckets(this.negative, A, A.negative, B);
    }
    diff(A) {
      this._min = Infinity;
      this._max = -Infinity;
      this._sum -= A.sum;
      this._count -= A.count;
      this._zeroCount -= A.zeroCount;
      let B = this._minScale(A);
      this._downscale(this.scale - B);
      this._diffBuckets(this.positive, A, A.positive, B);
      this._diffBuckets(this.negative, A, A.negative, B);
    }
    clone() {
      return new i_1(this.startTime, this._maxSize, this._recordMinMax, this._sum, this._count, this._zeroCount, this._min, this._max, this.positive.clone(), this.negative.clone(), this._mapping);
    }
    _updateBuckets(A, B, Q) {
      let Z = this._mapping.mapToIndex(B);
      let G = false;
      let Y = 0;
      let I = 0;
      if (A.length === 0) {
        A.indexStart = Z;
        A.indexEnd = A.indexStart;
        A.indexBase = A.indexStart;
      } else if (Z < A.indexStart && A.indexEnd - Z >= this._maxSize) {
        G = true;
        I = Z;
        Y = A.indexEnd;
      } else if (Z > A.indexEnd && Z - A.indexStart >= this._maxSize) {
        G = true;
        I = A.indexStart;
        Y = Z;
      }
      if (G) {
        let W = this._changeScale(Y, I);
        this._downscale(W);
        Z = this._mapping.mapToIndex(B);
      }
      this._incrementIndexBy(A, Z, Q);
    }
    _incrementIndexBy(A, B, Q) {
      if (Q === 0) {
        return;
      }
      if (A.length === 0) {
        A.indexStart = A.indexEnd = A.indexBase = B;
      }
      if (B < A.indexStart) {
        let G = A.indexEnd - B;
        if (G >= A.backing.length) {
          this._grow(A, G + 1);
        }
        A.indexStart = B;
      } else if (B > A.indexEnd) {
        let G = B - A.indexStart;
        if (G >= A.backing.length) {
          this._grow(A, G + 1);
        }
        A.indexEnd = B;
      }
      let Z = B - A.indexBase;
      if (Z < 0) {
        Z += A.backing.length;
      }
      A.incrementBucket(Z, Q);
    }
    _grow(A, B) {
      let Q = A.backing.length;
      let Z = A.indexBase - A.indexStart;
      let G = Q - Z;
      let Y = tu6.nextGreaterSquare(B);
      if (Y > this._maxSize) {
        Y = this._maxSize;
      }
      let I = Y - Z;
      A.backing.growTo(Y, G, I);
    }
    _changeScale(A, B) {
      let Q = 0;
      while (A - B >= this._maxSize) {
        A >>= 1;
        B >>= 1;
        Q++;
      }
      return Q;
    }
    _downscale(A) {
      if (A === 0) {
        return;
      }
      if (A < 0) {
        throw new Error(`impossible change of scale: ${this.scale}`);
      }
      let B = this._mapping.scale - A;
      this._positive.downscale(A);
      this._negative.downscale(A);
      this._mapping = l8B.getMapping(B);
    }
    _minScale(A) {
      let B = Math.min(this.scale, A.scale);
      let Q = re.combine(this._highLowAtScale(this.positive, this.scale, B), this._highLowAtScale(A.positive, A.scale, B));
      let Z = re.combine(this._highLowAtScale(this.negative, this.scale, B), this._highLowAtScale(A.negative, A.scale, B));
      return Math.min(B - this._changeScale(Q.high, Q.low), B - this._changeScale(Z.high, Z.low));
    }
    _highLowAtScale(A, B, Q) {
      if (A.length === 0) {
        return new re(0, -1);
      }
      let Z = B - Q;
      return new re(A.indexStart >> Z, A.indexEnd >> Z);
    }
    _mergeBuckets(A, B, Q, Z) {
      let G = Q.offset;
      let Y = B.scale - Z;
      for (let I = 0; I < Q.length; I++) {
        this._incrementIndexBy(A, G + I >> Y, Q.at(I));
      }
    }
    _diffBuckets(A, B, Q, Z) {
      let G = Q.offset;
      let Y = B.scale - Z;
      for (let I = 0; I < Q.length; I++) {
        let J = (G + I >> Y) - A.indexBase;
        if (J < 0) {
          J += A.backing.length;
        }
        A.decrementBucket(J, Q.at(I));
      }
      A.trim();
    }
  }
  i8B.ExponentialHistogramAccumulation = i_1;
  class p8B {
    _maxSize;
    _recordMinMax;
    kind = ru6.AggregatorKind.EXPONENTIAL_HISTOGRAM;
    constructor(A, B) {
      this._maxSize = A;
      this._recordMinMax = B;
    }
    createAccumulation(A) {
      return new i_1(A, this._maxSize, this._recordMinMax);
    }
    merge(A, B) {
      let Q = B.clone();
      Q.merge(A);
      return Q;
    }
    diff(A, B) {
      let Q = B.clone();
      Q.diff(A);
      return Q;
    }
    toMetricData(A, B, Q, Z) {
      return {
        descriptor: A,
        aggregationTemporality: B,
        dataPointType: DG1.DataPointType.EXPONENTIAL_HISTOGRAM,
        dataPoints: Q.map(([G, Y]) => {
          let I = Y.toPointValue();
          let W = A.type === DG1.InstrumentType.GAUGE || A.type === DG1.InstrumentType.UP_DOWN_COUNTER || A.type === DG1.InstrumentType.OBSERVABLE_GAUGE || A.type === DG1.InstrumentType.OBSERVABLE_UP_DOWN_COUNTER;
          return {
            attributes: G,
            startTime: Y.startTime,
            endTime: Z,
            value: {
              min: I.hasMinMax ? I.min : undefined,
              max: I.hasMinMax ? I.max : undefined,
              sum: !W ? I.sum : undefined,
              positive: {
                offset: I.positive.offset,
                bucketCounts: I.positive.bucketCounts
              },
              negative: {
                offset: I.negative.offset,
                bucketCounts: I.negative.bucketCounts
              },
              count: I.count,
              scale: I.scale,
              zeroCount: I.zeroCount
            }
          };
        })
      };
    }
  }
  i8B.ExponentialHistogramAggregator = p8B;
}