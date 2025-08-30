(D$8, OrA) => {
  var Y74 = va();
  var I74 = w90();
  var {
    kConnected: q90,
    kSize: DrA,
    kRunning: CrA,
    kPending: UrA,
    kQueued: K61,
    kBusy: W74,
    kFree: J74,
    kUrl: X74,
    kClose: F74,
    kDestroy: V74,
    kDispatch: K74
  } = VZ();
  var H74 = zrA();
  var mK = Symbol("clients");
  var eF = Symbol("needDrain");
  var H61 = Symbol("queue");
  var N90 = Symbol("closed resolve");
  var L90 = Symbol("onDrain");
  var ErA = Symbol("onConnect");
  var $rA = Symbol("onDisconnect");
  var wrA = Symbol("onConnectionError");
  var M90 = Symbol("get dispatcher");
  var NrA = Symbol("add client");
  var LrA = Symbol("remove client");
  var qrA = Symbol("stats");
  class MrA extends Y74 {
    constructor() {
      super();
      this[H61] = new I74();
      this[mK] = [];
      this[K61] = 0;
      let A = this;
      this[L90] = function B(Q, Z) {
        let G = A[H61];
        let Y = false;
        while (!Y) {
          let I = G.shift();
          if (!I) {
            break;
          }
          A[K61]--;
          Y = !this.dispatch(I.opts, I.handler);
        }
        this[eF] = Y;
        if (!this[eF] && A[eF]) {
          A[eF] = false;
          A.emit("drain", Q, [A, ...Z]);
        }
        if (A[N90] && G.isEmpty()) {
          Promise.all(A[mK].map(I => I.close())).then(A[N90]);
        }
      };
      this[ErA] = (B, Q) => {
        A.emit("connect", B, [A, ...Q]);
      };
      this[$rA] = (B, Q, Z) => {
        A.emit("disconnect", B, [A, ...Q], Z);
      };
      this[wrA] = (B, Q, Z) => {
        A.emit("connectionError", B, [A, ...Q], Z);
      };
      this[qrA] = new H74(this);
    }
    get [W74]() {
      return this[eF];
    }
    get [q90]() {
      return this[mK].filter(A => A[q90]).length;
    }
    get [J74]() {
      return this[mK].filter(A => A[q90] && !A[eF]).length;
    }
    get [UrA]() {
      let A = this[K61];
      for (let {
        [UrA]: B
      } of this[mK]) {
        A += B;
      }
      return A;
    }
    get [CrA]() {
      let A = 0;
      for (let {
        [CrA]: B
      } of this[mK]) {
        A += B;
      }
      return A;
    }
    get [DrA]() {
      let A = this[K61];
      for (let {
        [DrA]: B
      } of this[mK]) {
        A += B;
      }
      return A;
    }
    get stats() {
      return this[qrA];
    }
    async [F74]() {
      if (this[H61].isEmpty()) {
        await Promise.all(this[mK].map(A => A.close()));
      } else {
        await new Promise(A => {
          this[N90] = A;
        });
      }
    }
    async [V74](A) {
      while (true) {
        let B = this[H61].shift();
        if (!B) {
          break;
        }
        B.handler.onError(A);
      }
      await Promise.all(this[mK].map(B => B.destroy(A)));
    }
    [K74](A, B) {
      let Q = this[M90]();
      if (!Q) {
        this[eF] = true;
        this[H61].push({
          opts: A,
          handler: B
        });
        this[K61]++;
      } else if (!Q.dispatch(A, B)) {
        Q[eF] = true;
        this[eF] = !this[M90]();
      }
      return !this[eF];
    }
    [NrA](A) {
      A.on("drain", this[L90]).on("connect", this[ErA]).on("disconnect", this[$rA]).on("connectionError", this[wrA]);
      this[mK].push(A);
      if (this[eF]) {
        queueMicrotask(() => {
          if (this[eF]) {
            this[L90](A[X74], [this, A]);
          }
        });
      }
      return this;
    }
    [LrA](A) {
      A.close(() => {
        let B = this[mK].indexOf(A);
        if (B !== -1) {
          this[mK].splice(B, 1);
        }
      });
      this[eF] = this[mK].some(B => !B[eF] && B.closed !== true && B.destroyed !== true);
    }
  }
  OrA.exports = {
    PoolBase: MrA,
    kClients: mK,
    kNeedDrain: eF,
    kAddClient: NrA,
    kRemoveClient: LrA,
    kGetDispatcher: M90
  };
}