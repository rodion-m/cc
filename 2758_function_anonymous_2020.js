YLB => {
  Object.defineProperty(YLB, "__esModule", {
    value: true
  });
  YLB.SubchannelPool = undefined;
  YLB.getSubchannelPool = uZ5;
  var _Z5 = L$B();
  var xZ5 = kNB();
  var vZ5 = GE();
  var bZ5 = KH();
  var fZ5 = GLB();
  var hZ5 = 10000;
  class Sv1 {
    constructor() {
      this.pool = Object.create(null);
      this.cleanupTimer = null;
    }
    unrefUnusedSubchannels() {
      let A = true;
      for (let B in this.pool) {
        let Z = this.pool[B].filter(G => !G.subchannel.unrefIfOneRef());
        if (Z.length > 0) {
          A = false;
        }
        this.pool[B] = Z;
      }
      if (A && this.cleanupTimer !== null) {
        clearInterval(this.cleanupTimer);
        this.cleanupTimer = null;
      }
    }
    ensureCleanupTask() {
      var A;
      var B;
      if (this.cleanupTimer === null) {
        this.cleanupTimer = setInterval(() => {
          this.unrefUnusedSubchannels();
        }, hZ5);
        if ((B = (A = this.cleanupTimer).unref) !== null && B !== undefined) {
          B.call(A);
        }
      }
    }
    getOrCreateSubchannel(A, B, Q, Z) {
      this.ensureCleanupTask();
      let G = bZ5.uriToString(A);
      if (G in this.pool) {
        let I = this.pool[G];
        for (let W of I) {
          if (vZ5.subchannelAddressEqual(B, W.subchannelAddress) && _Z5.channelOptionsEqual(Q, W.channelArguments) && Z._equals(W.channelCredentials)) {
            return W.subchannel;
          }
        }
      }
      let Y = new xZ5.Subchannel(A, B, Q, Z, new fZ5.Http2SubchannelConnector(A));
      if (!(G in this.pool)) {
        this.pool[G] = [];
      }
      this.pool[G].push({
        subchannelAddress: B,
        channelArguments: Q,
        channelCredentials: Z,
        subchannel: Y
      });
      Y.ref();
      return Y;
    }
  }
  YLB.SubchannelPool = Sv1;
  var gZ5 = new Sv1();
  function uZ5(A) {
    if (A) {
      return gZ5;
    } else {
      return new Sv1();
    }
  }
}