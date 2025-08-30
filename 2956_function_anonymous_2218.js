(If7, RhB) => {
  var wq5 = Hh1();
  var qq5 = DR0();
  RhB.exports = SR0;
  function SR0(A, B) {
    this._window = A;
    this._href = B;
  }
  SR0.prototype = Object.create(qq5.prototype, {
    constructor: {
      value: SR0
    },
    href: {
      get: function () {
        return this._href;
      },
      set: function (A) {
        this.assign(A);
      }
    },
    assign: {
      value: function (A) {
        var B = new wq5(this._href);
        var Q = B.resolve(A);
        this._href = Q;
      }
    },
    replace: {
      value: function (A) {
        this.assign(A);
      }
    },
    reload: {
      value: function () {
        this.assign(this.href);
      }
    },
    toString: {
      value: function () {
        return this.href;
      }
    }
  });
}