$d0 => {
  Object.defineProperty($d0, "__esModule", {
    value: true
  });
  var JV1 = QB1();
  var KCQ = BB1();
  class Nl1 {
    constructor(A) {
      this._value = A;
    }
    get weight() {
      return 1;
    }
    add(A) {
      this._value += A;
    }
    toString() {
      return `${this._value}`;
    }
  }
  class Ll1 {
    constructor(A) {
      this._last = A;
      this._min = A;
      this._max = A;
      this._sum = A;
      this._count = 1;
    }
    get weight() {
      return 5;
    }
    add(A) {
      this._last = A;
      if (A < this._min) {
        this._min = A;
      }
      if (A > this._max) {
        this._max = A;
      }
      this._sum += A;
      this._count++;
    }
    toString() {
      return `${this._last}:${this._min}:${this._max}:${this._sum}:${this._count}`;
    }
  }
  class Ml1 {
    constructor(A) {
      this._value = [A];
    }
    get weight() {
      return this._value.length;
    }
    add(A) {
      this._value.push(A);
    }
    toString() {
      return this._value.join(":");
    }
  }
  class Ol1 {
    constructor(A) {
      this.first = A;
      this._value = new Set([A]);
    }
    get weight() {
      return this._value.size;
    }
    add(A) {
      this._value.add(A);
    }
    toString() {
      return Array.from(this._value).map(A => typeof A === "string" ? KCQ.simpleHash(A) : A).join(":");
    }
  }
  var HCQ = {
    [JV1.COUNTER_METRIC_TYPE]: Nl1,
    [JV1.GAUGE_METRIC_TYPE]: Ll1,
    [JV1.DISTRIBUTION_METRIC_TYPE]: Ml1,
    [JV1.SET_METRIC_TYPE]: Ol1
  };
  $d0.CounterMetric = Nl1;
  $d0.DistributionMetric = Ml1;
  $d0.GaugeMetric = Ll1;
  $d0.METRIC_MAP = HCQ;
  $d0.SetMetric = Ol1;
}