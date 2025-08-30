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