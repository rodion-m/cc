Pg0 => {
  Object.defineProperty(Pg0, "__esModule", {
    value: true
  });
  var EGQ = rD();
  var GR;
  (function (A) {
    A[A.PENDING = 0] = "PENDING";
    let Q = 1;
    A[A.RESOLVED = Q] = "RESOLVED";
    let Z = 2;
    A[A.REJECTED = Z] = "REJECTED";
  })(GR ||= {});
  function $GQ(A) {
    return new dq(B => {
      B(A);
    });
  }
  function wGQ(A) {
    return new dq((B, Q) => {
      Q(A);
    });
  }
  class dq {
    constructor(A) {
      dq.prototype.__init.call(this);
      dq.prototype.__init2.call(this);
      dq.prototype.__init3.call(this);
      dq.prototype.__init4.call(this);
      this._state = GR.PENDING;
      this._handlers = [];
      try {
        A(this._resolve, this._reject);
      } catch (B) {
        this._reject(B);
      }
    }
    then(A, B) {
      return new dq((Q, Z) => {
        this._handlers.push([false, G => {
          if (!A) {
            Q(G);
          } else {
            try {
              Q(A(G));
            } catch (Y) {
              Z(Y);
            }
          }
        }, G => {
          if (!B) {
            Z(G);
          } else {
            try {
              Q(B(G));
            } catch (Y) {
              Z(Y);
            }
          }
        }]);
        this._executeHandlers();
      });
    }
    catch(A) {
      return this.then(B => B, A);
    }
    finally(A) {
      return new dq((B, Q) => {
        let Z;
        let G;
        return this.then(Y => {
          G = false;
          Z = Y;
          if (A) {
            A();
          }
        }, Y => {
          G = true;
          Z = Y;
          if (A) {
            A();
          }
        }).then(() => {
          if (G) {
            Q(Z);
            return;
          }
          B(Z);
        });
      });
    }
    __init() {
      this._resolve = A => {
        this._setResult(GR.RESOLVED, A);
      };
    }
    __init2() {
      this._reject = A => {
        this._setResult(GR.REJECTED, A);
      };
    }
    __init3() {
      this._setResult = (A, B) => {
        if (this._state !== GR.PENDING) {
          return;
        }
        if (EGQ.isThenable(B)) {
          B.then(this._resolve, this._reject);
          return;
        }
        this._state = A;
        this._value = B;
        this._executeHandlers();
      };
    }
    __init4() {
      this._executeHandlers = () => {
        if (this._state === GR.PENDING) {
          return;
        }
        let A = this._handlers.slice();
        this._handlers = [];
        A.forEach(B => {
          if (B[0]) {
            return;
          }
          if (this._state === GR.RESOLVED) {
            B[1](this._value);
          }
          if (this._state === GR.REJECTED) {
            B[2](this._value);
          }
          B[0] = true;
        });
      };
    }
  }
  Pg0.SyncPromise = dq;
  Pg0.rejectedSyncPromise = wGQ;
  Pg0.resolvedSyncPromise = $GQ;
}