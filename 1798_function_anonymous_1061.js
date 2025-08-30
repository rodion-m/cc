(z$8, HrA) => {
  var {
    kFree: e84,
    kConnected: A74,
    kPending: B74,
    kQueued: Q74,
    kRunning: Z74,
    kSize: G74
  } = VZ();
  var Qg = Symbol("pool");
  class KrA {
    constructor(A) {
      this[Qg] = A;
    }
    get connected() {
      return this[Qg][A74];
    }
    get free() {
      return this[Qg][e84];
    }
    get pending() {
      return this[Qg][B74];
    }
    get queued() {
      return this[Qg][Q74];
    }
    get running() {
      return this[Qg][Z74];
    }
    get size() {
      return this[Qg][G74];
    }
  }
  HrA.exports = KrA;
}