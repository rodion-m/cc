class $Y1 {
    constructor(A, B, Q, Z, G, Y, I) {
      this.childPolicy = I;
      if (I.getLoadBalancerName() === "pick_first") {
        throw new Error("outlier_detection LB policy cannot have a pick_first child policy");
      }
      this.intervalMs = A ?? 10000;
      this.baseEjectionTimeMs = B ?? 30000;
      this.maxEjectionTimeMs = Q ?? 300000;
      this.maxEjectionPercent = Z ?? 10;
      this.successRateEjection = G ? Object.assign(Object.assign({}, RI5), G) : null;
      this.failurePercentageEjection = Y ? Object.assign(Object.assign({}, TI5), Y) : null;
    }
    getLoadBalancerName() {
      return IN0;
    }
    toJsonObject() {
      return {
        outlier_detection: {
          interval: em.msToDuration(this.intervalMs),
          base_ejection_time: em.msToDuration(this.baseEjectionTimeMs),
          max_ejection_time: em.msToDuration(this.maxEjectionTimeMs),
          max_ejection_percent: this.maxEjectionPercent,
          success_rate_ejection: this.successRateEjection ?? undefined,
          failure_percentage_ejection: this.failurePercentageEjection ?? undefined,
          child_policy: [this.childPolicy.toJsonObject()]
        }
      };
    }
    getIntervalMs() {
      return this.intervalMs;
    }
    getBaseEjectionTimeMs() {
      return this.baseEjectionTimeMs;
    }
    getMaxEjectionTimeMs() {
      return this.maxEjectionTimeMs;
    }
    getMaxEjectionPercent() {
      return this.maxEjectionPercent;
    }
    getSuccessRateEjectionConfig() {
      return this.successRateEjection;
    }
    getFailurePercentageEjectionConfig() {
      return this.failurePercentageEjection;
    }
    getChildPolicy() {
      return this.childPolicy;
    }
    static createFromJson(A) {
      GN0(A, "interval");
      GN0(A, "base_ejection_time");
      GN0(A, "max_ejection_time");
      av1(A, "max_ejection_percent");
      if ("success_rate_ejection" in A && A.success_rate_ejection !== undefined) {
        if (typeof A.success_rate_ejection !== "object") {
          throw new Error("outlier detection config success_rate_ejection must be an object");
        }
        v11(A.success_rate_ejection, "stdev_factor", "number", "success_rate_ejection");
        av1(A.success_rate_ejection, "enforcement_percentage", "success_rate_ejection");
        v11(A.success_rate_ejection, "minimum_hosts", "number", "success_rate_ejection");
        v11(A.success_rate_ejection, "request_volume", "number", "success_rate_ejection");
      }
      if ("failure_percentage_ejection" in A && A.failure_percentage_ejection !== undefined) {
        if (typeof A.failure_percentage_ejection !== "object") {
          throw new Error("outlier detection config failure_percentage_ejection must be an object");
        }
        av1(A.failure_percentage_ejection, "threshold", "failure_percentage_ejection");
        av1(A.failure_percentage_ejection, "enforcement_percentage", "failure_percentage_ejection");
        v11(A.failure_percentage_ejection, "minimum_hosts", "number", "failure_percentage_ejection");
        v11(A.failure_percentage_ejection, "request_volume", "number", "failure_percentage_ejection");
      }
      if (!("child_policy" in A) || !Array.isArray(A.child_policy)) {
        throw new Error("outlier detection config child_policy must be an array");
      }
      let Q = $I5.selectLbConfigFromList(A.child_policy);
      if (!Q) {
        throw new Error("outlier detection config child_policy: no valid recognized policy found");
      }
      return new $Y1(A.interval ? em.durationToMs(A.interval) : null, A.base_ejection_time ? em.durationToMs(A.base_ejection_time) : null, A.max_ejection_time ? em.durationToMs(A.max_ejection_time) : null, A.max_ejection_percent ?? null, A.success_rate_ejection, A.failure_percentage_ejection, Q);
    }
  }