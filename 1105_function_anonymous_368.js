Y1A => {
  Object.defineProperty(Y1A, "__esModule", {
    value: true
  });
  Y1A.Scheduler = undefined;
  var khQ = vK1();
  var _hQ = function () {
    function A(B, Q = A.now) {
      this.schedulerActionCtor = B;
      this.now = Q;
    }
    A.prototype.schedule = function (B, Q = 0, Z) {
      return new this.schedulerActionCtor(this, B).schedule(Z, Q);
    };
    A.now = khQ.dateTimestampProvider.now;
    return A;
  }();
  Y1A.Scheduler = _hQ;
}