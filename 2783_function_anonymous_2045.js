OOB => {
  Object.defineProperty(OOB, "__esModule", {
    value: true
  });
  OOB.OutlierDetectionLoadBalancer = OOB.OutlierDetectionLoadBalancingConfig = undefined;
  OOB.setup = PI5;
  var EI5 = ZE();
  var wOB = d6();
  var em = lq0();
  var qOB = aq0();
  var $I5 = dm();
  var wI5 = ix1();
  var qI5 = Bv();
  var ZN0 = GE();
  var NI5 = vv1();
  var LI5 = I3();
  var MI5 = "outlier_detection";
  function aW(A) {
    LI5.trace(wOB.LogVerbosity.DEBUG, MI5, A);
  }
  var IN0 = "outlier_detection";
  var OI5 = (process.env.GRPC_EXPERIMENTAL_ENABLE_OUTLIER_DETECTION ?? "true") === "true";
  var RI5 = {
    stdev_factor: 1900,
    enforcement_percentage: 100,
    minimum_hosts: 5,
    request_volume: 100
  };
  var TI5 = {
    threshold: 85,
    enforcement_percentage: 100,
    minimum_hosts: 5,
    request_volume: 50
  };
  function v11(A, B, Q, Z) {
    if (B in A && A[B] !== undefined && typeof A[B] !== Q) {
      let G = Z ? `${Z}.${B}` : B;
      throw new Error(`outlier detection config ${G} parse error: expected ${Q}, got ${typeof A[B]}`);
    }
  }
  function GN0(A, B, Q) {
    let Z = Q ? `${Q}.${B}` : B;
    if (B in A && A[B] !== undefined) {
      if (!em.isDuration(A[B])) {
        throw new Error(`outlier detection config ${Z} parse error: expected Duration, got ${typeof A[B]}`);
      }
      if (!(A[B].seconds >= 0) || !(A[B].seconds <= 315576000000) || !(A[B].nanos >= 0) || !(A[B].nanos <= 999999999)) {
        throw new Error(`outlier detection config ${Z} parse error: values out of range for non-negative Duaration`);
      }
    }
  }
  function av1(A, B, Q) {
    let Z = Q ? `${Q}.${B}` : B;
    v11(A, B, "number", Q);
    if (B in A && A[B] !== undefined && (!(A[B] >= 0) || !(A[B] <= 100))) {
      throw new Error(`outlier detection config ${Z} parse error: value out of range for percentage (0-100)`);
    }
  }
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
  OOB.OutlierDetectionLoadBalancingConfig = $Y1;
  class NOB extends NI5.BaseSubchannelWrapper {
    constructor(A, B) {
      super(A);
      this.mapEntry = B;
      this.refCount = 0;
    }
    ref() {
      this.child.ref();
      this.refCount += 1;
    }
    unref() {
      this.child.unref();
      this.refCount -= 1;
      if (this.refCount <= 0) {
        if (this.mapEntry) {
          let A = this.mapEntry.subchannelWrappers.indexOf(this);
          if (A >= 0) {
            this.mapEntry.subchannelWrappers.splice(A, 1);
          }
        }
      }
    }
    eject() {
      this.setHealthy(false);
    }
    uneject() {
      this.setHealthy(true);
    }
    getMapEntry() {
      return this.mapEntry;
    }
    getWrappedSubchannel() {
      return this.child;
    }
  }
  function YN0() {
    return {
      success: 0,
      failure: 0
    };
  }
  class LOB {
    constructor() {
      this.activeBucket = YN0();
      this.inactiveBucket = YN0();
    }
    addSuccess() {
      this.activeBucket.success += 1;
    }
    addFailure() {
      this.activeBucket.failure += 1;
    }
    switchBuckets() {
      this.inactiveBucket = this.activeBucket;
      this.activeBucket = YN0();
    }
    getLastSuccesses() {
      return this.inactiveBucket.success;
    }
    getLastFailures() {
      return this.inactiveBucket.failure;
    }
  }
  class MOB {
    constructor(A, B) {
      this.wrappedPicker = A;
      this.countCalls = B;
    }
    pick(A) {
      let B = this.wrappedPicker.pick(A);
      if (B.pickResultType === qI5.PickResultType.COMPLETE) {
        let Q = B.subchannel;
        let Z = Q.getMapEntry();
        if (Z) {
          let G = B.onCallEnded;
          if (this.countCalls) {
            G = Y => {
              var I;
              if (Y === wOB.Status.OK) {
                Z.counter.addSuccess();
              } else {
                Z.counter.addFailure();
              }
              if ((I = B.onCallEnded) !== null && I !== undefined) {
                I.call(B, Y);
              }
            };
          }
          return Object.assign(Object.assign({}, B), {
            subchannel: Q.getWrappedSubchannel(),
            onCallEnded: G
          });
        } else {
          return Object.assign(Object.assign({}, B), {
            subchannel: Q.getWrappedSubchannel()
          });
        }
      } else {
        return B;
      }
    }
  }
  class WN0 {
    constructor(A) {
      this.entryMap = new ZN0.EndpointMap();
      this.latestConfig = null;
      this.timerStartTime = null;
      this.childBalancer = new wI5.ChildLoadBalancerHandler(qOB.createChildChannelControlHelper(A, {
        createSubchannel: (B, Q) => {
          let Z = A.createSubchannel(B, Q);
          let G = this.entryMap.getForSubchannelAddress(B);
          let Y = new NOB(Z, G);
          if (G?.currentEjectionTimestamp !== null) {
            Y.eject();
          }
          if (G !== null && G !== undefined) {
            G.subchannelWrappers.push(Y);
          }
          return Y;
        },
        updateState: (B, Q, Z) => {
          if (B === EI5.ConnectivityState.READY) {
            A.updateState(B, new MOB(Q, this.isCountingEnabled()), Z);
          } else {
            A.updateState(B, Q, Z);
          }
        }
      }));
      this.ejectionTimer = setInterval(() => {}, 0);
      clearInterval(this.ejectionTimer);
    }
    isCountingEnabled() {
      return this.latestConfig !== null && (this.latestConfig.getSuccessRateEjectionConfig() !== null || this.latestConfig.getFailurePercentageEjectionConfig() !== null);
    }
    getCurrentEjectionPercent() {
      let A = 0;
      for (let B of this.entryMap.values()) {
        if (B.currentEjectionTimestamp !== null) {
          A += 1;
        }
      }
      return A * 100 / this.entryMap.size;
    }
    runSuccessRateCheck(A) {
      if (!this.latestConfig) {
        return;
      }
      let B = this.latestConfig.getSuccessRateEjectionConfig();
      if (!B) {
        return;
      }
      aW("Running success rate check");
      let Q = B.request_volume;
      let Z = 0;
      let G = [];
      for (let [F, V] of this.entryMap.entries()) {
        let K = V.counter.getLastSuccesses();
        let H = V.counter.getLastFailures();
        aW("Stats for " + ZN0.endpointToString(F) + ": successes=" + K + " failures=" + H + " targetRequestVolume=" + Q);
        if (K + H >= Q) {
          Z += 1;
          G.push(K / (K + H));
        }
      }
      aW("Found " + Z + " success rate candidates; currentEjectionPercent=" + this.getCurrentEjectionPercent() + " successRates=[" + G + "]");
      if (Z < B.minimum_hosts) {
        return;
      }
      let Y = G.reduce((F, V) => F + V) / G.length;
      let I = 0;
      for (let F of G) {
        let V = F - Y;
        I += V * V;
      }
      let W = I / G.length;
      let J = Math.sqrt(W);
      let X = Y - J * (B.stdev_factor / 1000);
      aW("stdev=" + J + " ejectionThreshold=" + X);
      for (let [F, V] of this.entryMap.entries()) {
        if (this.getCurrentEjectionPercent() >= this.latestConfig.getMaxEjectionPercent()) {
          break;
        }
        let K = V.counter.getLastSuccesses();
        let H = V.counter.getLastFailures();
        if (K + H < Q) {
          continue;
        }
        let z = K / (K + H);
        aW("Checking candidate " + F + " successRate=" + z);
        if (z < X) {
          let D = Math.random() * 100;
          aW("Candidate " + F + " randomNumber=" + D + " enforcement_percentage=" + B.enforcement_percentage);
          if (D < B.enforcement_percentage) {
            aW("Ejecting candidate " + F);
            this.eject(V, A);
          }
        }
      }
    }
    runFailurePercentageCheck(A) {
      if (!this.latestConfig) {
        return;
      }
      let B = this.latestConfig.getFailurePercentageEjectionConfig();
      if (!B) {
        return;
      }
      aW("Running failure percentage check. threshold=" + B.threshold + " request volume threshold=" + B.request_volume);
      let Q = 0;
      for (let Z of this.entryMap.values()) {
        let G = Z.counter.getLastSuccesses();
        let Y = Z.counter.getLastFailures();
        if (G + Y >= B.request_volume) {
          Q += 1;
        }
      }
      if (Q < B.minimum_hosts) {
        return;
      }
      for (let [Z, G] of this.entryMap.entries()) {
        if (this.getCurrentEjectionPercent() >= this.latestConfig.getMaxEjectionPercent()) {
          break;
        }
        let Y = G.counter.getLastSuccesses();
        let I = G.counter.getLastFailures();
        aW("Candidate successes=" + Y + " failures=" + I);
        if (Y + I < B.request_volume) {
          continue;
        }
        if (I * 100 / (I + Y) > B.threshold) {
          let J = Math.random() * 100;
          aW("Candidate " + Z + " randomNumber=" + J + " enforcement_percentage=" + B.enforcement_percentage);
          if (J < B.enforcement_percentage) {
            aW("Ejecting candidate " + Z);
            this.eject(G, A);
          }
        }
      }
    }
    eject(A, B) {
      A.currentEjectionTimestamp = new Date();
      A.ejectionTimeMultiplier += 1;
      for (let Q of A.subchannelWrappers) {
        Q.eject();
      }
    }
    uneject(A) {
      A.currentEjectionTimestamp = null;
      for (let B of A.subchannelWrappers) {
        B.uneject();
      }
    }
    switchAllBuckets() {
      for (let A of this.entryMap.values()) {
        A.counter.switchBuckets();
      }
    }
    startTimer(A) {
      var B;
      var Q;
      this.ejectionTimer = setTimeout(() => this.runChecks(), A);
      if ((Q = (B = this.ejectionTimer).unref) !== null && Q !== undefined) {
        Q.call(B);
      }
    }
    runChecks() {
      let A = new Date();
      aW("Ejection timer running");
      this.switchAllBuckets();
      if (!this.latestConfig) {
        return;
      }
      this.timerStartTime = A;
      this.startTimer(this.latestConfig.getIntervalMs());
      this.runSuccessRateCheck(A);
      this.runFailurePercentageCheck(A);
      for (let [B, Q] of this.entryMap.entries()) {
        if (Q.currentEjectionTimestamp === null) {
          if (Q.ejectionTimeMultiplier > 0) {
            Q.ejectionTimeMultiplier -= 1;
          }
        } else {
          let Z = this.latestConfig.getBaseEjectionTimeMs();
          let G = this.latestConfig.getMaxEjectionTimeMs();
          let Y = new Date(Q.currentEjectionTimestamp.getTime());
          Y.setMilliseconds(Y.getMilliseconds() + Math.min(Z * Q.ejectionTimeMultiplier, Math.max(Z, G)));
          if (Y < new Date()) {
            aW("Unejecting " + B);
            this.uneject(Q);
          }
        }
      }
    }
    updateAddressList(A, B, Q) {
      if (!(B instanceof $Y1)) {
        return;
      }
      aW("Received update with config: " + JSON.stringify(B.toJsonObject(), undefined, 2));
      for (let G of A) {
        if (!this.entryMap.has(G)) {
          aW("Adding map entry for " + ZN0.endpointToString(G));
          this.entryMap.set(G, {
            counter: new LOB(),
            currentEjectionTimestamp: null,
            ejectionTimeMultiplier: 0,
            subchannelWrappers: []
          });
        }
      }
      this.entryMap.deleteMissing(A);
      let Z = B.getChildPolicy();
      this.childBalancer.updateAddressList(A, Z, Q);
      if (B.getSuccessRateEjectionConfig() || B.getFailurePercentageEjectionConfig()) {
        if (this.timerStartTime) {
          aW("Previous timer existed. Replacing timer");
          clearTimeout(this.ejectionTimer);
          let G = B.getIntervalMs() - (new Date().getTime() - this.timerStartTime.getTime());
          this.startTimer(G);
        } else {
          aW("Starting new timer");
          this.timerStartTime = new Date();
          this.startTimer(B.getIntervalMs());
          this.switchAllBuckets();
        }
      } else {
        aW("Counting disabled. Cancelling timer.");
        this.timerStartTime = null;
        clearTimeout(this.ejectionTimer);
        for (let G of this.entryMap.values()) {
          this.uneject(G);
          G.ejectionTimeMultiplier = 0;
        }
      }
      this.latestConfig = B;
    }
    exitIdle() {
      this.childBalancer.exitIdle();
    }
    resetBackoff() {
      this.childBalancer.resetBackoff();
    }
    destroy() {
      clearTimeout(this.ejectionTimer);
      this.childBalancer.destroy();
    }
    getTypeName() {
      return IN0;
    }
  }
  OOB.OutlierDetectionLoadBalancer = WN0;
  function PI5() {
    if (OI5) {
      qOB.registerLoadBalancerType(IN0, WN0, $Y1);
    }
  }
}