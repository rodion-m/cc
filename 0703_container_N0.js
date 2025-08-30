class _N0 {
  endpoint;
  timeout;
  pendingExports = [];
  isShutdown = false;
  constructor(A = {}) {
    this.endpoint = "https://api.anthropic.com/api/claude_code/metrics";
    this.timeout = A.timeout || 5000;
  }
  async export(A, B) {
    if (this.isShutdown) {
      B({
        code: Bd.ExportResultCode.FAILED,
        error: new Error("Exporter has been shutdown")
      });
      return;
    }
    let Q = this.doExport(A, B);
    this.pendingExports.push(Q);
    Q.finally(() => {
      let Z = this.pendingExports.indexOf(Q);
      if (Z > -1) {
        this.pendingExports.splice(Z, 1);
      }
    });
  }
  async doExport(A, B) {
    try {
      if (!(await _W("tengu_metrics_exporter_enabled"))) {
        B({
          code: Bd.ExportResultCode.SUCCESS
        });
        return;
      }
      if (!(await aTB()).enabled) {
        x1("Metrics export disabled by organization setting");
        B({
          code: Bd.ExportResultCode.SUCCESS
        });
        return;
      }
      let G = this.transformMetricsForInternal(A);
      let Y = AV(GC());
      if (Y.error) {
        x1(`Metrics export failed: ${Y.error}`);
        B({
          code: Bd.ExportResultCode.FAILED,
          error: new Error(Y.error)
        });
        return;
      }
      let I = {
        "Content-Type": "application/json",
        "User-Agent": lC(),
        ...Y.headers
      };
      let W = await GB.post(this.endpoint, G, {
        timeout: this.timeout,
        headers: I
      });
      x1("BigQuery metrics exported successfully");
      x1(`API Response: ${JSON.stringify(W.data, null, 2)}`);
      B({
        code: Bd.ExportResultCode.SUCCESS
      });
    } catch (Q) {
      x1(`BigQuery metrics export failed: ${Q instanceof Error ? Q.message : String(Q)}`);
      w1(Q);
      B({
        code: Bd.ExportResultCode.FAILED,
        error: Q instanceof Error ? Q : new Error("Unknown export error")
      });
    }
  }
  transformMetricsForInternal(A) {
    let B = A.resource.attributes;
    let Q = {
      "service.name": B["service.name"] || "claude-code",
      "service.version": B["service.version"] || "unknown",
      "os.type": B["os.type"] || "unknown",
      "os.version": B["os.version"] || "unknown",
      "host.arch": B["host.arch"] || "unknown",
      "aggregation.temporality": this.selectAggregationTemporality() === kN0.AggregationTemporality.DELTA ? "delta" : "cumulative"
    };
    if (B["wsl.version"]) {
      Q["wsl.version"] = B["wsl.version"];
    }
    if (o2()) {
      Q["user.customer_type"] = "claude_ai";
      let G = GI();
      if (G) {
        Q["user.subscription_type"] = G;
      }
    } else {
      Q["user.customer_type"] = "api";
    }
    return {
      resource_attributes: Q,
      metrics: A.scopeMetrics.flatMap(G => G.metrics.map(Y => ({
        name: Y.descriptor.name,
        description: Y.descriptor.description,
        unit: Y.descriptor.unit,
        data_points: this.extractDataPoints(Y)
      })))
    };
  }
  extractDataPoints(A) {
    return (A.dataPoints || []).filter(Q => typeof Q.value === "number").map(Q => ({
      attributes: this.convertAttributes(Q.attributes),
      value: Q.value,
      timestamp: this.hrTimeToISOString(Q.endTime || Q.startTime || [Date.now() / 1000, 0])
    }));
  }
  async shutdown() {
    this.isShutdown = true;
    await this.forceFlush();
    x1("BigQuery metrics exporter shutdown complete");
  }
  async forceFlush() {
    await Promise.all(this.pendingExports);
    x1("BigQuery metrics exporter flush complete");
  }
  convertAttributes(A) {
    let B = {};
    if (A) {
      for (let [Q, Z] of Object.entries(A)) {
        if (Z !== undefined && Z !== null) {
          B[Q] = String(Z);
        }
      }
    }
    return B;
  }
  hrTimeToISOString(A) {
    let [B, Q] = A;
    return new Date(B * 1000 + Q / 1000000).toISOString();
  }
  selectAggregationTemporality() {
    return kN0.AggregationTemporality.DELTA;
  }
}