vc0 => {
  Object.defineProperty(vc0, "__esModule", {
    value: true
  });
  var JEQ = EA();
  var _c0 = QB1();
  var XEQ = Rl1();
  var FEQ = t21();
  var KV1 = BB1();
  class xc0 {
    constructor(A) {
      this._client = A;
      this._buckets = new Map();
      this._interval = setInterval(() => this.flush(), _c0.DEFAULT_BROWSER_FLUSH_INTERVAL);
    }
    add(A, B, Q, Z = "none", G = {}, Y = JEQ.timestampInSeconds()) {
      let I = Math.floor(Y);
      let W = KV1.sanitizeMetricKey(B);
      let J = KV1.sanitizeTags(G);
      let X = KV1.sanitizeUnit(Z);
      let F = KV1.getBucketKey(A, W, X, J);
      let V = this._buckets.get(F);
      let K = V && A === _c0.SET_METRIC_TYPE ? V.metric.weight : 0;
      if (V) {
        V.metric.add(Q);
        if (V.timestamp < I) {
          V.timestamp = I;
        }
      } else {
        V = {
          metric: new XEQ.METRIC_MAP[A](Q),
          timestamp: I,
          metricType: A,
          name: W,
          unit: X,
          tags: J
        };
        this._buckets.set(F, V);
      }
      let H = typeof Q === "string" ? V.metric.weight - K : Q;
      FEQ.updateMetricSummaryOnActiveSpan(A, W, H, X, G, F);
    }
    flush() {
      if (this._buckets.size === 0) {
        return;
      }
      if (this._client.captureAggregateMetrics) {
        let A = Array.from(this._buckets).map(([, B]) => B);
        this._client.captureAggregateMetrics(A);
      }
      this._buckets.clear();
    }
    close() {
      clearInterval(this._interval);
      this.flush();
    }
  }
  vc0.BrowserMetricsAggregator = xc0;
}