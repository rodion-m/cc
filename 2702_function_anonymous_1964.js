V$B => {
  Object.defineProperty(V$B, "__esModule", {
    value: true
  });
  V$B.BackoffTimeout = undefined;
  var V65 = d6();
  var K65 = I3();
  var H65 = "backoff";
  var z65 = 1000;
  var D65 = 1.6;
  var C65 = 120000;
  var U65 = 0.2;
  function E65(A, B) {
    return Math.random() * (B - A) + A;
  }
  class px1 {
    constructor(A, B) {
      this.callback = A;
      this.initialDelay = z65;
      this.multiplier = D65;
      this.maxDelay = C65;
      this.jitter = U65;
      this.running = false;
      this.hasRef = true;
      this.startTime = new Date();
      this.endTime = new Date();
      this.id = px1.getNextId();
      if (B) {
        if (B.initialDelay) {
          this.initialDelay = B.initialDelay;
        }
        if (B.multiplier) {
          this.multiplier = B.multiplier;
        }
        if (B.jitter) {
          this.jitter = B.jitter;
        }
        if (B.maxDelay) {
          this.maxDelay = B.maxDelay;
        }
      }
      this.trace("constructed initialDelay=" + this.initialDelay + " multiplier=" + this.multiplier + " jitter=" + this.jitter + " maxDelay=" + this.maxDelay);
      this.nextDelay = this.initialDelay;
      this.timerId = setTimeout(() => {}, 0);
      clearTimeout(this.timerId);
    }
    static getNextId() {
      return this.nextId++;
    }
    trace(A) {
      K65.trace(V65.LogVerbosity.DEBUG, H65, "{" + this.id + "} " + A);
    }
    runTimer(A) {
      var B;
      var Q;
      this.trace("runTimer(delay=" + A + ")");
      this.endTime = this.startTime;
      this.endTime.setMilliseconds(this.endTime.getMilliseconds() + A);
      clearTimeout(this.timerId);
      this.timerId = setTimeout(() => {
        this.trace("timer fired");
        this.running = false;
        this.callback();
      }, A);
      if (!this.hasRef) {
        if ((Q = (B = this.timerId).unref) !== null && Q !== undefined) {
          Q.call(B);
        }
      }
    }
    runOnce() {
      this.trace("runOnce()");
      this.running = true;
      this.startTime = new Date();
      this.runTimer(this.nextDelay);
      let A = Math.min(this.nextDelay * this.multiplier, this.maxDelay);
      let B = A * this.jitter;
      this.nextDelay = A + E65(-B, B);
    }
    stop() {
      this.trace("stop()");
      clearTimeout(this.timerId);
      this.running = false;
    }
    reset() {
      this.trace("reset() running=" + this.running);
      this.nextDelay = this.initialDelay;
      if (this.running) {
        let A = new Date();
        let B = this.startTime;
        B.setMilliseconds(B.getMilliseconds() + this.nextDelay);
        clearTimeout(this.timerId);
        if (A < B) {
          this.runTimer(B.getTime() - A.getTime());
        } else {
          this.running = false;
        }
      }
    }
    isRunning() {
      return this.running;
    }
    ref() {
      var A;
      var B;
      this.hasRef = true;
      if ((B = (A = this.timerId).ref) !== null && B !== undefined) {
        B.call(A);
      }
    }
    unref() {
      var A;
      var B;
      this.hasRef = false;
      if ((B = (A = this.timerId).unref) !== null && B !== undefined) {
        B.call(A);
      }
    }
    getEndTime() {
      return this.endTime;
    }
  }
  V$B.BackoffTimeout = px1;
  px1.nextId = 0;
}