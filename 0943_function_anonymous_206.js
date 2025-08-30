Nd0 => {
  Object.defineProperty(Nd0, "__esModule", {
    value: true
  });
  var wd0 = EA();
  var ZB1 = QB1();
  var $CQ = Rl1();
  var wCQ = t21();
  var XV1 = BB1();
  class qd0 {
    constructor(A) {
      this._client = A;
      this._buckets = new Map();
      this._bucketsTotalWeight = 0;
      this._interval = setInterval(() => this._flush(), ZB1.DEFAULT_FLUSH_INTERVAL);
      if (this._interval.unref) {
        this._interval.unref();
      }
      this._flushShift = Math.floor(Math.random() * ZB1.DEFAULT_FLUSH_INTERVAL / 1000);
      this._forceFlush = false;
    }
    add(A, B, Q, Z = "none", G = {}, Y = wd0.timestampInSeconds()) {
      let I = Math.floor(Y);
      let W = XV1.sanitizeMetricKey(B);
      let J = XV1.sanitizeTags(G);
      let X = XV1.sanitizeUnit(Z);
      let F = XV1.getBucketKey(A, W, X, J);
      let V = this._buckets.get(F);
      let K = V && A === ZB1.SET_METRIC_TYPE ? V.metric.weight : 0;
      if (V) {
        V.metric.add(Q);
        if (V.timestamp < I) {
          V.timestamp = I;
        }
      } else {
        V = {
          metric: new $CQ.METRIC_MAP[A](Q),
          timestamp: I,
          metricType: A,
          name: W,
          unit: X,
          tags: J
        };
        this._buckets.set(F, V);
      }
      let H = typeof Q === "string" ? V.metric.weight - K : Q;
      wCQ.updateMetricSummaryOnActiveSpan(A, W, H, X, G, F);
      this._bucketsTotalWeight += V.metric.weight;
      if (this._bucketsTotalWeight >= ZB1.MAX_WEIGHT) {
        this.flush();
      }
    }
    flush() {
      this._forceFlush = true;
      this._flush();
    }
    close() {
      this._forceFlush = true;
      clearInterval(this._interval);
      this._flush();
    }
    _flush() {
      if (this._forceFlush) {
        this._forceFlush = false;
        this._bucketsTotalWeight = 0;
        this._captureMetrics(this._buckets);
        this._buckets.clear();
        return;
      }
      let A = Math.floor(wd0.timestampInSeconds()) - ZB1.DEFAULT_FLUSH_INTERVAL / 1000 - this._flushShift;
      let B = new Map();
      for (let [Q, Z] of this._buckets) {
        if (Z.timestamp <= A) {
          B.set(Q, Z);
          this._bucketsTotalWeight -= Z.metric.weight;
        }
      }
      for (let [Q] of B) {
        this._buckets.delete(Q);
      }
      this._captureMetrics(B);
    }
    _captureMetrics(A) {
      if (A.size > 0 && this._client.captureAggregateMetrics) {
        let B = Array.from(A).map(([, Q]) => Q);
        this._client.captureAggregateMetrics(B);
      }
    }
  }
  Nd0.MetricsAggregator = qd0;
}