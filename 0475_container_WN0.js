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